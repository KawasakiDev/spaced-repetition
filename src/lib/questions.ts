import { parseFrontmatter } from './frontmatter';
import type { Question } from '../types';

export const UNCATEGORIZED = '未分類';

const modules = import.meta.glob('/questions/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function idFromPath(path: string): string {
  return path.replace(/^\/questions\//, '');
}

function categoryFromId(id: string): string {
  const slash = id.indexOf('/');
  return slash === -1 ? UNCATEGORIZED : id.slice(0, slash);
}

function titleFromContent(content: string, fallback: string): string {
  const heading = content.match(/^#\s+(.+)$/m);
  return heading ? heading[1].trim() : fallback;
}

const ANSWER_HEADING = /^##\s*解答\s*$/m;

function splitAnswer(content: string): { problem: string; answer: string | null } {
  const match = ANSWER_HEADING.exec(content);
  if (!match) return { problem: content, answer: null };
  const problem = content.slice(0, match.index).trimEnd();
  const answer = content.slice(match.index + match[0].length).trim();
  return { problem, answer: answer || null };
}

let cache: Question[] | null = null;

export function loadQuestions(): Question[] {
  if (cache) return cache;

  cache = Object.entries(modules)
    .filter(([path]) => {
      const basename = path.split('/').pop() ?? '';
      return !basename.toLowerCase().startsWith('readme') && !basename.startsWith('_');
    })
    .map(([path, raw]) => {
      const id = idFromPath(path);
      const category = categoryFromId(id);
      const { data, content } = parseFrontmatter(raw);
      const fallbackTitle = (id.split('/').pop() ?? id).replace(/\.md$/, '');
      const title =
        (typeof data.title === 'string' && data.title) ||
        titleFromContent(content, fallbackTitle);
      const tags = Array.isArray(data.tags)
        ? data.tags
        : typeof data.tags === 'string' && data.tags
          ? [data.tags]
          : [];
      const { problem, answer } = splitAnswer(content);

      return { id, title, category, tags, content: problem, answer } satisfies Question;
    })
    .sort((a, b) => a.title.localeCompare(b.title, 'ja'));

  return cache;
}
