import { useMemo, useState } from 'react';
import type { Question } from '../types';
import type { useAssignments } from '../lib/storage';
import { UNCATEGORIZED } from '../lib/questions';
import { isMastered, stageOccurrences } from '../lib/schedule';
import { formatJapanese, todayStr } from '../lib/date';
import { MarkdownView } from './MarkdownView';
import { StageBadge } from './StageBadge';

type Assignments = ReturnType<typeof useAssignments>;

const ALL_CATEGORIES = 'すべて';

export function QuestionManager({
  questions,
  assignments,
  startQuestion,
  rescheduleQuestion,
  removeQuestion,
}: {
  questions: Question[];
  assignments: Assignments['assignments'];
  startQuestion: Assignments['startQuestion'];
  rescheduleQuestion: Assignments['rescheduleQuestion'];
  removeQuestion: Assignments['removeQuestion'];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [openId, setOpenId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const names = Array.from(new Set(questions.map((q) => q.category)));
    names.sort((a, b) => {
      if (a === UNCATEGORIZED) return 1;
      if (b === UNCATEGORIZED) return -1;
      return a.localeCompare(b, 'ja');
    });
    return names;
  }, [questions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter((question) => {
      if (category !== ALL_CATEGORIES && question.category !== category) return false;
      if (!q) return true;
      return (
        question.title.toLowerCase().includes(q) ||
        question.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [questions, query, category]);

  const grouped = useMemo(() => {
    const map = new Map<string, Question[]>();
    for (const question of filtered) {
      const list = map.get(question.category);
      if (list) list.push(question);
      else map.set(question.category, [question]);
    }
    return categories
      .filter((c) => map.has(c))
      .map((c) => [c, map.get(c)!] as const);
  }, [filtered, categories]);

  return (
    <div className="page">
      <header className="page-header">
        <h1>問題管理</h1>
        <p className="page-subtitle">{questions.length}問中 {filtered.length}問を表示</p>
      </header>

      <input
        type="text"
        className="search-input"
        placeholder="タイトルやタグで検索"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="category-chips">
        <button
          type="button"
          className={
            category === ALL_CATEGORIES ? 'category-chip category-chip--active' : 'category-chip'
          }
          onClick={() => setCategory(ALL_CATEGORIES)}
        >
          {ALL_CATEGORIES}
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={category === c ? 'category-chip category-chip--active' : 'category-chip'}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {grouped.map(([cat, list]) => (
        <section className="plan-section" key={cat}>
          <h2 className="plan-section-title">
            {cat} ({list.length})
          </h2>
          <ul className="question-list">
            {list.map((question) => (
              <li key={question.id}>
                <ManagerRow
                  question={question}
                  assignment={assignments[question.id]}
                  isOpen={openId === question.id}
                  onToggle={() =>
                    setOpenId((id) => (id === question.id ? null : question.id))
                  }
                  onStart={(date) => startQuestion(question.id, date)}
                  onReschedule={(date) => rescheduleQuestion(question.id, date)}
                  onRemove={() => removeQuestion(question.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>該当する問題が見つかりません。</p>
        </div>
      )}
    </div>
  );
}

function ManagerRow({
  question,
  assignment,
  isOpen,
  onToggle,
  onStart,
  onReschedule,
  onRemove,
}: {
  question: Question;
  assignment: Assignments['assignments'][string] | undefined;
  isOpen: boolean;
  onToggle: () => void;
  onStart: (date: string) => void;
  onReschedule: (date: string) => void;
  onRemove: () => void;
}) {
  const [pendingDate, setPendingDate] = useState(assignment?.startDate ?? todayStr());
  const [editingDate, setEditingDate] = useState(false);

  const mastered = assignment ? isMastered(assignment) : false;
  const occurrences = assignment ? stageOccurrences(assignment) : null;

  return (
    <div className="question-card">
      <div className="question-card-header" onClick={onToggle}>
        <div className="question-card-title-row">
          {mastered && <StageBadge label="習得済み" variant="done" />}
          {!assignment && <StageBadge label="未開始" variant="overdue" />}
          <span className="question-title">{question.title}</span>
        </div>
        <div className="tag-list">
          <span className="category-pill">{question.category}</span>
          {question.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="question-card-body">
          <MarkdownView content={question.content} />
        </div>
      )}

      <div className="manager-schedule">
        {assignment && occurrences && (
          <div className="stage-timeline">
            {occurrences.map((occ) => (
              <div
                key={occ.stageIndex}
                className={
                  'stage-timeline-item' +
                  (occ.completed
                    ? ' stage-timeline-item--done'
                    : occ.daysDiff < 0
                      ? ' stage-timeline-item--overdue'
                      : occ.daysDiff === 0
                        ? ' stage-timeline-item--today'
                        : '')
                }
                title={formatJapanese(occ.date)}
              >
                <span className="stage-timeline-label">{occ.label}</span>
                <span className="stage-timeline-date">
                  {occ.date.slice(5).replace('-', '/')}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="manager-actions">
          {!assignment ? (
            <>
              <input
                type="date"
                className="date-input"
                value={pendingDate}
                onChange={(e) => setPendingDate(e.target.value)}
              />
              <button type="button" className="btn-primary" onClick={() => onStart(pendingDate)}>
                この日から開始
              </button>
            </>
          ) : editingDate ? (
            <>
              <input
                type="date"
                className="date-input"
                value={pendingDate}
                onChange={(e) => setPendingDate(e.target.value)}
              />
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onReschedule(pendingDate);
                  setEditingDate(false);
                }}
              >
                更新
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditingDate(false)}
              >
                キャンセル
              </button>
            </>
          ) : (
            <>
              <span className="manager-start-date">
                開始日: {formatJapanese(assignment.startDate)}
              </span>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setPendingDate(assignment.startDate);
                  setEditingDate(true);
                }}
              >
                開始日を変更
              </button>
              <button type="button" className="btn-danger" onClick={onRemove}>
                リセット
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
