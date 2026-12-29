import { Injectable, computed, inject, signal } from '@angular/core';
import { Task, TaskStatus } from '../models/task';
import { TaskService } from './task.service';

@Injectable({ providedIn: 'root' })
export class TaskFilterService {
  private readonly taskService = inject(TaskService);

  private readonly querySignal = signal('');
  private readonly statusesSignal = signal<ReadonlySet<TaskStatus>>(new Set());

  private readonly normalizedQuery = computed(() => this.querySignal().trim().toLowerCase());

  readonly query = this.querySignal.asReadonly();
  readonly statuses = this.statusesSignal.asReadonly();

  readonly isActive = computed(
    () => this.normalizedQuery() !== '' || this.statusesSignal().size > 0,
  );

  readonly columns = computed(() =>
    this.taskService.columns().map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) => this.matches(task)),
    })),
  );

  readonly totalCount = computed(() => this.taskService.tasks().length);

  readonly visibleCount = computed(() =>
    this.columns().reduce((count, column) => count + column.tasks.length, 0),
  );

  setQuery(query: string): void {
    this.querySignal.set(query);
  }

  toggleStatus(status: TaskStatus): void {
    this.statusesSignal.update((current) => {
      const next = new Set(current);
      if (!next.delete(status)) {
        next.add(status);
      }
      return next;
    });
  }

  clear(): void {
    this.querySignal.set('');
    this.statusesSignal.set(new Set());
  }

  private matches(task: Task): boolean {
    const statuses = this.statusesSignal();
    return (
      (statuses.size === 0 || statuses.has(task.status)) &&
      task.title.toLowerCase().includes(this.normalizedQuery())
    );
  }
}
