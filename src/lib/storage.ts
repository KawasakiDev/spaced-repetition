import { useCallback, useEffect, useState } from 'react';
import type { Assignment, AssignmentsMap, StageGrade } from '../types';

const STORAGE_KEY = 'spaced-repetition:assignments';

// Older versions stored a plain `completedStages: number[]` with no grade.
// Treat those as 'great' so existing progress isn't silently discarded.
function normalizeAssignment(raw: unknown): Assignment {
  const value = raw as {
    startDate: string;
    completedStages?: number[];
    stageResults?: Partial<Record<number, StageGrade>>;
  };
  if (value.stageResults) {
    return { startDate: value.startDate, stageResults: value.stageResults };
  }
  const stageResults: Partial<Record<number, StageGrade>> = {};
  for (const stageIndex of value.completedStages ?? []) {
    stageResults[stageIndex] = 'great';
  }
  return { startDate: value.startDate, stageResults };
}

function readStorage(): AssignmentsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const normalized: AssignmentsMap = {};
    for (const [id, assignment] of Object.entries(parsed)) {
      normalized[id] = normalizeAssignment(assignment);
    }
    return normalized;
  } catch {
    return {};
  }
}

function writeStorage(assignments: AssignmentsMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
}

export function useAssignments() {
  const [assignments, setAssignments] = useState<AssignmentsMap>(() => readStorage());

  useEffect(() => {
    writeStorage(assignments);
  }, [assignments]);

  // Bulk-assigns a start date to every question id given, preserving any
  // completed stages already recorded (so re-picking a date for an
  // in-progress question doesn't wipe its history).
  const assignStartDate = useCallback((questionIds: string[], startDate: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        const existing = prev[id];
        next[id] = { startDate, stageResults: existing?.stageResults ?? {} };
      }
      return next;
    });
  }, []);

  const removeQuestion = useCallback((questionId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const setStageResult = useCallback(
    (questionId: string, stageIndex: number, grade: StageGrade) => {
      setAssignments((prev) => {
        const existing = prev[questionId];
        if (!existing) return prev;
        return {
          ...prev,
          [questionId]: {
            ...existing,
            stageResults: { ...existing.stageResults, [stageIndex]: grade },
          },
        };
      });
    },
    [],
  );

  return {
    assignments,
    assignStartDate,
    removeQuestion,
    setStageResult,
  };
}
