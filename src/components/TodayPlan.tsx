import { useMemo, useState } from 'react';
import type { Question } from '../types';
import type { useAssignments } from '../lib/storage';
import { getTodayItems } from '../lib/schedule';
import { formatJapanese, todayStr } from '../lib/date';
import { MarkdownView } from './MarkdownView';
import { StageBadge } from './StageBadge';

type Assignments = ReturnType<typeof useAssignments>;

export function TodayPlan({
  questions,
  assignments,
  setStageCompleted,
}: {
  questions: Question[];
  assignments: Assignments['assignments'];
  setStageCompleted: Assignments['setStageCompleted'];
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const items = useMemo(
    () => getTodayItems(questions, assignments),
    [questions, assignments],
  );

  const overdue = items.filter((item) => item.stage.daysDiff < 0);
  const dueToday = items.filter((item) => item.stage.daysDiff === 0);

  return (
    <div className="page">
      <header className="page-header">
        <h1>本日の学習計画</h1>
        <p className="page-subtitle">{formatJapanese(todayStr())}</p>
      </header>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>今日取り組む問題はありません。お疲れさまでした。</p>
          <p className="empty-state-hint">
            「問題管理」タブから新しい問題を学習開始できます。
          </p>
        </div>
      ) : (
        <>
          {overdue.length > 0 && (
            <section className="plan-section">
              <h2 className="plan-section-title">期限超過</h2>
              <ul className="question-list">
                {overdue.map(({ question, stage }) => (
                  <li
                    key={question.id}
                    className={
                      openId === question.id ? 'question-list-item question-list-item--expanded' : 'question-list-item'
                    }
                  >
                    <QuestionRow
                      question={question}
                      badgeLabel={stage.label}
                      badgeVariant="overdue"
                      isOpen={openId === question.id}
                      onToggle={() =>
                        setOpenId((id) => (id === question.id ? null : question.id))
                      }
                      onComplete={() =>
                        setStageCompleted(question.id, stage.stageIndex, true)
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {dueToday.length > 0 && (
            <section className="plan-section">
              <h2 className="plan-section-title">本日分</h2>
              <ul className="question-list">
                {dueToday.map(({ question, stage }) => (
                  <li
                    key={question.id}
                    className={
                      openId === question.id ? 'question-list-item question-list-item--expanded' : 'question-list-item'
                    }
                  >
                    <QuestionRow
                      question={question}
                      badgeLabel={stage.label}
                      badgeVariant="default"
                      isOpen={openId === question.id}
                      onToggle={() =>
                        setOpenId((id) => (id === question.id ? null : question.id))
                      }
                      onComplete={() =>
                        setStageCompleted(question.id, stage.stageIndex, true)
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function QuestionRow({
  question,
  badgeLabel,
  badgeVariant,
  isOpen,
  onToggle,
  onComplete,
}: {
  question: Question;
  badgeLabel: string;
  badgeVariant: 'default' | 'overdue';
  isOpen: boolean;
  onToggle: () => void;
  onComplete: () => void;
}) {
  return (
    <div className="question-card">
      <div className="question-card-header" onClick={onToggle}>
        <div className="question-card-title-row">
          <StageBadge label={badgeLabel} variant={badgeVariant} />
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
        <div className="question-card-body question-card-body--large">
          <MarkdownView content={question.content} />
        </div>
      )}

      <div className="question-card-actions">
        <button type="button" className="btn-secondary" onClick={onToggle}>
          {isOpen ? '閉じる' : '内容を見る'}
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
        >
          完了にする
        </button>
      </div>
    </div>
  );
}
