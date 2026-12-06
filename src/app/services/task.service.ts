import { Injectable, computed, signal } from '@angular/core';
import { BOARD_COLUMNS, Task, TaskStatus } from '../models/task';

const DAY = 24 * 60 * 60 * 1000;

function daysAgo(days: number): Date {
  return new Date(Date.now() - days * DAY);
}

const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Formularz rejestracji z walidacją',
    description: 'Reactive forms, walidacja hasła i komunikaty błędów pod polami.',
    status: 'todo',
    tags: ['forms', 'ux'],
    createdAt: daysAgo(0),
  },
  {
    id: 2,
    title: 'Paginacja listy zamówień',
    description: 'Serwerowa paginacja, 20 pozycji na stronę, zapamiętanie strony w URL.',
    status: 'todo',
    tags: ['api'],
    createdAt: daysAgo(1),
  },
  {
    id: 3,
    title: 'Skeleton loadery na dashboardzie',
    description: 'Zamiast spinnera szkielety kart, dopóki dane się ładują.',
    status: 'todo',
    tags: ['ux', 'performance'],
    createdAt: daysAgo(4),
  },
  {
    id: 4,
    title: 'Migracja serwisu koszyka na signals',
    description: 'BehaviorSubject zastąpić signal i computed, bez zmian w API komponentów.',
    status: 'in-progress',
    tags: ['signals', 'refactor'],
    createdAt: daysAgo(2),
  },
  {
    id: 5,
    title: 'Lazy loading modułu raportów',
    description: 'Wydzielić raporty do osobnego chunka i ładować przy wejściu na trasę.',
    status: 'in-progress',
    tags: ['performance'],
    createdAt: daysAgo(6),
  },
  {
    id: 6,
    title: 'Testy komponentu tabeli',
    description: 'Sortowanie, filtrowanie i pusty stan.',
    status: 'done',
    tags: ['tests'],
    createdAt: daysAgo(9),
  },
  {
    id: 7,
    title: 'Ikony w nawigacji',
    description: 'Jeden zestaw ikon SVG zamiast trzech różnych bibliotek.',
    status: 'done',
    tags: ['ux'],
    createdAt: daysAgo(15),
  },
];

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly tasksSignal = signal<Task[]>(INITIAL_TASKS);

  readonly tasks = this.tasksSignal.asReadonly();

  readonly columns = computed(() =>
    BOARD_COLUMNS.map((column) => ({
      ...column,
      tasks: this.tasksSignal().filter((task) => task.status === column.status),
    })),
  );

  readonly openCount = computed(
    () => this.tasksSignal().filter((task) => task.status !== 'done').length,
  );

  moveTask(id: number, status: TaskStatus): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }
}
