import { useMemo, useState } from 'react';
import type { Question } from '../types';
import type { useAssignments } from '../lib/storage';
import { getItemsByDate } from '../lib/schedule';
import { formatJapanese, todayStr, toDateStr } from '../lib/date';
import { StageBadge } from './StageBadge';

type Assignments = ReturnType<typeof useAssignments>;

const WEEKDAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'];

interface MonthCursor {
  year: number;
  month: number; // 0-indexed
}

function currentMonthCursor(): MonthCursor {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

function buildMonthGrid(cursor: MonthCursor): (string | null)[] {
  const firstDay = new Date(cursor.year, cursor.month, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();

  const cells: (string | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(toDateStr(new Date(cursor.year, cursor.month, day)));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarPlan({
  questions,
  assignments,
}: {
  questions: Question[];
  assignments: Assignments['assignments'];
}) {
  const today = todayStr();
  const [cursor, setCursor] = useState<MonthCursor>(currentMonthCursor);
  const [selectedDate, setSelectedDate] = useState(today);

  const itemsByDate = useMemo(
    () => getItemsByDate(questions, assignments),
    [questions, assignments],
  );

  const cells = useMemo(() => buildMonthGrid(cursor), [cursor]);
  const selectedItems = itemsByDate.get(selectedDate) ?? [];

  const changeMonth = (delta: number) => {
    setCursor((prev) => {
      const date = new Date(prev.year, prev.month + delta, 1);
      return { year: date.getFullYear(), month: date.getMonth() };
    });
  };

  const goToToday = () => {
    setCursor(currentMonthCursor());
    setSelectedDate(today);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>日ごとの問題</h1>
        <p className="page-subtitle">カレンダーから日付を選ぶと、その日の演習一覧が表示されます。</p>
      </header>

      <div className="calendar-layout">
        <div className="calendar-card">
          <div className="calendar-toolbar">
            <button type="button" className="btn-secondary" onClick={() => changeMonth(-1)}>
              ‹ 前月
            </button>
            <span className="calendar-month-label">
              {cursor.year}年{cursor.month + 1}月
            </span>
            <button type="button" className="btn-secondary" onClick={() => changeMonth(1)}>
              翌月 ›
            </button>
            <button type="button" className="btn-secondary calendar-today-btn" onClick={goToToday}>
              今日
            </button>
          </div>

          <div className="calendar-grid">
            {WEEKDAY_LABELS.map((label) => (
              <div className="calendar-weekday" key={label}>
                {label}
              </div>
            ))}
            {cells.map((date, index) => {
              if (!date) {
                return <div className="calendar-day calendar-day--empty" key={`pad-${index}`} />;
              }
              const items = itemsByDate.get(date) ?? [];
              const isToday = date === today;
              const isSelected = date === selectedDate;
              const isOverdue = items.length > 0 && date < today;

              const className = [
                'calendar-day',
                isToday && 'calendar-day--today',
                isSelected && 'calendar-day--selected',
                items.length > 0 && (isOverdue ? 'calendar-day--overdue' : 'calendar-day--has-items'),
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  type="button"
                  key={date}
                  className={className}
                  onClick={() => setSelectedDate(date)}
                >
                  <span className="calendar-day-number">{Number(date.slice(-2))}</span>
                  {items.length > 0 && <span className="calendar-day-count">{items.length}問</span>}
                </button>
              );
            })}
          </div>
        </div>

        <section className="calendar-detail">
          <h2 className="plan-section-title">
            {formatJapanese(selectedDate)}
            {selectedItems.length > 0 ? ` ・ ${selectedItems.length}問` : ''}
          </h2>

          {selectedItems.length === 0 ? (
            <div className="empty-state">
              <p>この日に予定されている問題はありません。</p>
            </div>
          ) : (
            <ul className="calendar-detail-list">
              {selectedItems.map(({ question, stage }) => (
                <li key={`${question.id}-${stage.stageIndex}`} className="calendar-detail-item">
                  <StageBadge
                    label={stage.label}
                    variant={stage.daysDiff < 0 ? 'overdue' : 'default'}
                  />
                  <span className="question-title">{question.title}</span>
                  <span className="category-pill">{question.category}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
