import { useCallback, useEffect, useState } from 'react';
import type { AssignmentsMap } from '../types';

const STORAGE_KEY = 'spaced-repetition:assignments';

function readStorage(): AssignmentsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AssignmentsMap) : {};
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
        next[id] = { startDate, completedStages: existing?.completedStages ?? [] };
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

  const setStageCompleted = useCallback(
    (questionId: string, stageIndex: number, completed: boolean) => {
      setAssignments((prev) => {
        const existing = prev[questionId];
        if (!existing) return prev;
        const completedStages = completed
          ? [...new Set([...existing.completedStages, stageIndex])]
          : existing.completedStages.filter((i) => i !== stageIndex);
        return {
          ...prev,
          [questionId]: { ...existing, completedStages },
        };
      });
    },
    [],
  );

  return {
    assignments,
    assignStartDate,
    removeQuestion,
    setStageCompleted,
  };
}
