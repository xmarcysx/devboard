import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('tworzy aplikację', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renderuje trzy kolumny tablicy', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const titles = Array.from(compiled.querySelectorAll('.column-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(titles).toEqual(['To do', 'In progress', 'Done']);
  });

  it('filtruje tablicę i pokazuje pusty stan w kolumnach bez zadań', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.chip[data-status="done"]')!.click();
    await fixture.whenStable();

    const columns = Array.from(compiled.querySelectorAll('.column'));
    expect(columns.map((column) => column.querySelectorAll('app-task-card').length)).toEqual([
      0, 0, 2,
    ]);
    expect(columns.map((column) => column.querySelector('.empty')?.textContent?.trim())).toEqual([
      'Brak pasujących zadań',
      'Brak pasujących zadań',
      undefined,
    ]);
  });
});
