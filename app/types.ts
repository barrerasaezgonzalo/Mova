
export type QuadrantId = 'inbox' | 'do' | 'schedule' | 'reference';

export interface Task {
  id: string;
  title: string;
  important: boolean;
  dueDate: string;
  note: string;
  completed: boolean;
  quadrant: QuadrantId;
}

export interface QuadrantConfig {
  id: QuadrantId;
  title: string;
  headerClass: string;
  badgeClass: string;
}