export interface Question {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
  answer: string | null;
}

export type StageGrade = 'great' | 'struggled';

export interface Assignment {
  startDate: string; // YYYY-MM-DD
  // stageIndex -> grade given when that stage was completed
  stageResults: Partial<Record<number, StageGrade>>;
}

export type AssignmentsMap = Record<string, Assignment>;

export interface Stage {
  label: string;
  offsetDays: number;
}
