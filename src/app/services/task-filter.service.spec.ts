import { TestBed } from '@angular/core/testing';
import { TaskFilterService } from './task-filter.service';
import { TaskService } from './task.service';

describe('TaskFilterService', () => {
  let filter: TaskFilterService;

  const visibleIds = () =>
    filter.columns().flatMap((column) => column.tasks.map((task) => task.id));

  beforeEach(() => {
    filter = TestBed.inject(TaskFilterService);
  });

  it('bez filtrów pokazuje wszystkie zadania', () => {
    expect(filter.isActive()).toBe(false);
    expect(visibleIds()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(filter.visibleCount()).toBe(7);
    expect(filter.totalCount()).toBe(7);
  });

  it('filtruje po tytule bez rozróżniania wielkości liter', () => {
    filter.setQuery('LOAD');

    expect(visibleIds()).toEqual([3, 5]);
    expect(filter.visibleCount()).toBe(2);
    expect(filter.totalCount()).toBe(7);
    expect(filter.isActive()).toBe(true);
  });

  it('rozpoznaje polskie znaki niezależnie od wielkości liter', () => {
    filter.setQuery('WALIDACJĄ');

    expect(visibleIds()).toEqual([1]);
  });

  it('szuka tylko w tytule, nie w opisie', () => {
    filter.setQuery('BehaviorSubject');

    expect(visibleIds()).toEqual([]);
  });

  it('pomija spacje na brzegach zapytania', () => {
    filter.setQuery('  ikony ');
    expect(visibleIds()).toEqual([7]);

    filter.setQuery('   ');
    expect(visibleIds()).toHaveLength(7);
    expect(filter.isActive()).toBe(false);
  });

  it('filtruje po jednym i po kilku statusach', () => {
    filter.toggleStatus('done');
    expect(visibleIds()).toEqual([6, 7]);

    filter.toggleStatus('in-progress');
    expect(visibleIds()).toEqual([4, 5, 6, 7]);
  });

  it('po odznaczeniu ostatniego statusu pokazuje wszystkie zadania', () => {
    filter.toggleStatus('done');
    filter.toggleStatus('done');

    expect(visibleIds()).toHaveLength(7);
    expect(filter.isActive()).toBe(false);
  });

  it('łączy filtr tekstu i statusu', () => {
    filter.setQuery('load');
    filter.toggleStatus('in-progress');

    expect(visibleIds()).toEqual([5]);
  });

  it('zachowuje kolumny bez pasujących zadań', () => {
    filter.toggleStatus('done');

    expect(filter.columns().map((column) => [column.status, column.tasks.length])).toEqual([
      ['todo', 0],
      ['in-progress', 0],
      ['done', 2],
    ]);
  });

  it('czyści wszystkie filtry', () => {
    filter.setQuery('load');
    filter.toggleStatus('todo');

    filter.clear();

    expect(filter.query()).toBe('');
    expect(filter.statuses().size).toBe(0);
    expect(filter.isActive()).toBe(false);
    expect(visibleIds()).toHaveLength(7);
  });

  it('uwzględnia zmianę statusu zadania przy aktywnym filtrze', () => {
    filter.toggleStatus('done');

    TestBed.inject(TaskService).moveTask(5, 'done');

    expect(visibleIds()).toEqual([5, 6, 7]);
  });
});
