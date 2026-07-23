export interface ParsedMarkdown {
  data: Record<string, string | string[]>;
  content: string;
}

// Minimal frontmatter parser: supports `key: value` and `key: [a, b, c]`.
// Avoids pulling in a full YAML parser for a handful of simple fields.
export function parseFrontmatter(raw: string): ParsedMarkdown {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const [, frontmatter, body] = match;
  const data: Record<string, string | string[]> = {};

  for (const line of frontmatter.split(/\r?\n/)) {
    const fieldMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!fieldMatch) continue;
    const key = fieldMatch[1].trim();
    const rawValue = fieldMatch[2].trim();

    if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
      data[key] = rawValue
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = rawValue.replace(/^["']|["']$/g, '');
    }
  }

  return { data, content: body.replace(/^\r?\n/, '') };
}
