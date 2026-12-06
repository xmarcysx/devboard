export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  tags: string[];
  createdAt: Date;
}

export interface BoardColumn {
  status: TaskStatus;
  label: string;
}

export const BOARD_COLUMNS: readonly BoardColumn[] = [
  { status: 'todo', label: 'To do' },
  { status: 'in-progress', label: 'In progress' },
  { status: 'done', label: 'Done' },
];
