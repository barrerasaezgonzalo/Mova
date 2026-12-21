
export type QuadrantId = 'inbox' | 'action' | 'schedule' | 'reference';

export interface Task {
  id: string;
  title: string;
  important: boolean;
  dueDate: string;
  note: string;
  completed: boolean;
  quadrant: QuadrantId;
}
