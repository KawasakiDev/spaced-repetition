import { useMemo, useState } from 'react';
import type { Question, StageGrade } from '../types';
import type { useAssignments } from '../lib/storage';
import { getTodayItems } from '../lib/schedule';
import { formatJapanese, todayStr } from '../lib/date';
import { MarkdownView } from './MarkdownView';
import { StageBadge } from './StageBadge';

type Assignments = ReturnType<typeof useAssignments>;

const PREVIOUS_GRADE_LABEL: Record<StageGrade, string> = {
  great: '前回: ばっちり解けた',
  struggled: '前回: 間違えたが解けた',
};

export function TodayPlan({
  questions,
  assignments,
  setStageResult,
}: {
  questions: Question[];
  assignments: Assignments['assignments'];
  setStageResult: Assignments['setStageResult'];
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [openAnswerId, setOpenAnswerId] = useState<string | null>(null);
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
                {overdue.map(({ question, stage, previousGrade }) => (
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
                      previousGrade={previousGrade}
                      isOpen={openId === question.id}
                      onToggle={() =>
                        setOpenId((id) => (id === question.id ? null : question.id))
                      }
                      isAnswerOpen={openAnswerId === question.id}
                      onToggleAnswer={() =>
                        setOpenAnswerId((id) => (id === question.id ? null : question.id))
                      }
                      onGrade={(grade) => setStageResult(question.id, stage.stageIndex, grade)}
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
                {dueToday.map(({ question, stage, previousGrade }) => (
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
                      previousGrade={previousGrade}
                      isOpen={openId === question.id}
                      onToggle={() =>
                        setOpenId((id) => (id === question.id ? null : question.id))
                      }
                      isAnswerOpen={openAnswerId === question.id}
                      onToggleAnswer={() =>
                        setOpenAnswerId((id) => (id === question.id ? null : question.id))
                      }
                      onGrade={(grade) => setStageResult(question.id, stage.stageIndex, grade)}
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
  previousGrade,
  isOpen,
  onToggle,
  isAnswerOpen,
  onToggleAnswer,
  onGrade,
}: {
  question: Question;
  badgeLabel: string;
  badgeVariant: 'default' | 'overdue';
  previousGrade: StageGrade | undefined;
  isOpen: boolean;
  onToggle: () => void;
  isAnswerOpen: boolean;
  onToggleAnswer: () => void;
  onGrade: (grade: StageGrade) => void;
}) {
  return (
    <div className="question-card">
      <div className="question-card-header" onClick={onToggle}>
        <div className="question-card-title-row">
          <StageBadge label={badgeLabel} variant={badgeVariant} />
          {previousGrade && (
            <StageBadge
              label={PREVIOUS_GRADE_LABEL[previousGrade]}
              variant={previousGrade === 'great' ? 'great' : 'struggled'}
            />
          )}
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

      {isAnswerOpen && question.answer && (
        <div className="question-card-body question-card-body--large question-card-body--answer">
          <div className="answer-label">解答</div>
          <MarkdownView content={question.answer} />
        </div>
      )}

      <div className="question-card-actions">
        <div className="content-toggle-buttons">
          <button type="button" className="btn-secondary" onClick={onToggle}>
            {isOpen ? '閉じる' : '内容を見る'}
          </button>
          {question.answer && (
            <button type="button" className="btn-secondary" onClick={onToggleAnswer}>
              {isAnswerOpen ? '解答を閉じる' : '解答を見る'}
            </button>
          )}
        </div>
        <div className="grade-buttons">
          <button
            type="button"
            className="btn-success"
            onClick={(e) => {
              e.stopPropagation();
              onGrade('great');
            }}
          >
            ばっちり解けた
          </button>
          <button
            type="button"
            className="btn-warning"
            onClick={(e) => {
              e.stopPropagation();
              onGrade('struggled');
            }}
          >
            間違えたが解けた
          </button>
        </div>
      </div>
    </div>
  );
}
