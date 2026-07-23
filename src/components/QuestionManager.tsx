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
  assignStartDate,
  removeQuestion,
}: {
  questions: Question[];
  assignments: Assignments['assignments'];
  assignStartDate: Assignments['assignStartDate'];
  removeQuestion: Assignments['removeQuestion'];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [openId, setOpenId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkDate, setBulkDate] = useState(todayStr());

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
    return categories.filter((c) => map.has(c)).map((c) => [c, map.get(c)!] as const);
  }, [filtered, categories]);

  const toggleSelected = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleGroupSelected = (list: Question[]) => {
    setSelected((prev) => {
      const next = new Set(prev);
      const allSelected = list.every((q) => next.has(q.id));
      for (const q of list) {
        if (allSelected) next.delete(q.id);
        else next.add(q.id);
      }
      return next;
    });
  };

  const selectAllFiltered = () => setSelected(new Set(filtered.map((q) => q.id)));
  const clearSelection = () => setSelected(new Set());

  const applyBulkStart = () => {
    if (selected.size === 0) return;
    assignStartDate(Array.from(selected), bulkDate);
    clearSelection();
  };

  return (
    <div className="manager-page">
      <header className="page-header">
        <h1>問題管理</h1>
        <p className="page-subtitle">
          {questions.length}問中 {filtered.length}問を表示
        </p>
      </header>

      <div className="manager-toolbar">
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
              category === ALL_CATEGORIES
                ? 'category-chip category-chip--active'
                : 'category-chip'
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
      </div>

      <div className="bulk-bar">
        <label className="bulk-date-label">
          開始日
          <input
            type="date"
            className="date-input"
            value={bulkDate}
            onChange={(e) => setBulkDate(e.target.value)}
          />
        </label>
        <button type="button" className="btn-secondary" onClick={selectAllFiltered}>
          表示中を全選択
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={clearSelection}
          disabled={selected.size === 0}
        >
          選択解除
        </button>
        <span className="bulk-count">{selected.size}件選択中</span>
        <button
          type="button"
          className="btn-primary"
          onClick={applyBulkStart}
          disabled={selected.size === 0}
        >
          選択した問題をこの日から開始
        </button>
      </div>

      <div className="manager-table-wrap">
        {grouped.map(([cat, list]) => (
          <section className="manager-group" key={cat}>
            <label className="manager-group-title">
              <input
                type="checkbox"
                checked={list.every((q) => selected.has(q.id))}
                onChange={() => toggleGroupSelected(list)}
              />
              <span>
                {cat} ({list.length})
              </span>
            </label>
            <div className="manager-table-card">
              <table className="manager-table">
                <tbody>
                  {list.map((question) => (
                    <QuestionRow
                      key={question.id}
                      question={question}
                      assignment={assignments[question.id]}
                      isOpen={openId === question.id}
                      isSelected={selected.has(question.id)}
                      onToggleOpen={() =>
                        setOpenId((id) => (id === question.id ? null : question.id))
                      }
                      onToggleSelected={() => toggleSelected(question.id)}
                      onRemove={() => removeQuestion(question.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {filtered.length === 0 && (
          <div className="empty-state">
            <p>該当する問題が見つかりません。</p>
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionRow({
  question,
  assignment,
  isOpen,
  isSelected,
  onToggleOpen,
  onToggleSelected,
  onRemove,
}: {
  question: Question;
  assignment: Assignments['assignments'][string] | undefined;
  isOpen: boolean;
  isSelected: boolean;
  onToggleOpen: () => void;
  onToggleSelected: () => void;
  onRemove: () => void;
}) {
  const mastered = assignment ? isMastered(assignment) : false;
  const occurrences = assignment ? stageOccurrences(assignment) : null;

  return (
    <>
      <tr className="q-row">
        <td className="q-cell q-cell--check">
          <input type="checkbox" checked={isSelected} onChange={onToggleSelected} />
        </td>
        <td className="q-cell q-cell--status">
          {mastered ? (
            <StageBadge label="習得済み" variant="done" />
          ) : !assignment ? (
            <StageBadge label="未開始" variant="overdue" />
          ) : null}
        </td>
        <td className="q-cell q-cell--title" onClick={onToggleOpen}>
          <span className="question-title">{question.title}</span>
          <div className="tag-list">
            {question.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </td>
        <td className="q-cell q-cell--timeline">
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
        </td>
        <td className="q-cell q-cell--date">
          {assignment && (
            <span className="manager-start-date">{formatJapanese(assignment.startDate)}</span>
          )}
        </td>
        <td className="q-cell q-cell--actions">
          {assignment && (
            <button type="button" className="btn-danger" onClick={onRemove}>
              リセット
            </button>
          )}
        </td>
      </tr>

      {isOpen && (
        <tr className="q-row-expand">
          <td className="q-cell q-cell--expand" colSpan={6}>
            <MarkdownView content={question.content} />
          </td>
        </tr>
      )}
    </>
  );
}
