import type { Assignment, AssignmentsMap, Question, Stage, StageGrade } from '../types';
import { addDays, daysFromToday } from './date';

// Ebbinghaus-based review milestones. offsetDays is relative to the
// assignment's startDate (day1 = the start date itself).
export const STAGES: Stage[] = [
  { label: '1日目', offsetDays: 0 },
  { label: '2日目', offsetDays: 1 },
  { label: '4日目', offsetDays: 3 },
  { label: '7日目', offsetDays: 6 },
  { label: '14日目', offsetDays: 13 },
  { label: '30日目', offsetDays: 29 },
];

export interface StageOccurrence {
  stageIndex: number;
  label: string;
  date: string;
  completed: boolean;
  daysDiff: number; // 0 = today, negative = overdue
}

export function stageOccurrences(assignment: Assignment): StageOccurrence[] {
  return STAGES.map((stage, stageIndex) => {
    const date = addDays(assignment.startDate, stage.offsetDays);
    return {
      stageIndex,
      label: stage.label,
      date,
      completed: assignment.stageResults[stageIndex] !== undefined,
      daysDiff: daysFromToday(date),
    };
  });
}

export function isMastered(assignment: Assignment): boolean {
  return assignment.stageResults[STAGES.length - 1] !== undefined;
}

// The stage that should currently be worked on: the earliest
// incomplete stage whose date has arrived (today or earlier).
export function currentDueStage(assignment: Assignment): StageOccurrence | null {
  const due = stageOccurrences(assignment).filter(
    (occ) => !occ.completed && occ.daysDiff <= 0,
  );
  if (due.length === 0) return null;
  return due.reduce((earliest, occ) => (occ.date < earliest.date ? occ : earliest));
}

export function nextUpcomingStage(assignment: Assignment): StageOccurrence | null {
  const upcoming = stageOccurrences(assignment).filter(
    (occ) => !occ.completed && occ.daysDiff > 0,
  );
  if (upcoming.length === 0) return null;
  return upcoming.reduce((soonest, occ) => (occ.date < soonest.date ? occ : soonest));
}

export interface TodayItem {
  question: Question;
  stage: StageOccurrence;
  previousGrade: StageGrade | undefined;
}

// Every assigned question whose next incomplete review is due today or
// overdue, sorted so the most overdue items surface first.
export function getTodayItems(
  questions: Question[],
  assignments: AssignmentsMap,
): TodayItem[] {
  const items: TodayItem[] = [];
  for (const question of questions) {
    const assignment = assignments[question.id];
    if (!assignment) continue;
    const stage = currentDueStage(assignment);
    if (!stage) continue;
    const previousGrade =
      stage.stageIndex > 0 ? assignment.stageResults[stage.stageIndex - 1] : undefined;
    items.push({ question, stage, previousGrade });
  }
  return items.sort((a, b) => a.stage.date.localeCompare(b.stage.date));
}

export interface DateItem {
  question: Question;
  stage: StageOccurrence;
}

// Groups every not-yet-completed review occurrence by the date it's
// scheduled on, regardless of whether that date is in the past, today, or
// upcoming. Used to power calendar-style views of the review workload.
export function getItemsByDate(
  questions: Question[],
  assignments: AssignmentsMap,
): Map<string, DateItem[]> {
  const map = new Map<string, DateItem[]>();
  for (const question of questions) {
    const assignment = assignments[question.id];
    if (!assignment) continue;
    for (const stage of stageOccurrences(assignment)) {
      if (stage.completed) continue;
      const list = map.get(stage.date);
      if (list) list.push({ question, stage });
      else map.set(stage.date, [{ question, stage }]);
    }
  }
  return map;
}
