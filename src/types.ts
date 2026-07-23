export interface Question {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
}

export interface Assignment {
  startDate: string; // YYYY-MM-DD
  completedStages: number[]; // indices into STAGES that have been checked off
}

export type AssignmentsMap = Record<string, Assignment>;

export interface Stage {
  label: string;
  offsetDays: number;
}
