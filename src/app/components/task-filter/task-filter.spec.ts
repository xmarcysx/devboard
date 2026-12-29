import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFilter } from './task-filter';

describe('TaskFilter', () => {
  let fixture: ComponentFixture<TaskFilter>;
  let element: HTMLElement;

  const input = () => element.querySelector<HTMLInputElement>('.search-input')!;
  const chips = () => Array.from(element.querySelectorAll<HTMLButtonElement>('.chip'));
  const pressed = () => chips().map((chip) => chip.getAttribute('aria-pressed'));
  const clearButton = () => element.querySelector<HTMLButtonElement>('.clear');
  const summary = () => element.querySelector('.summary')?.textContent?.trim();

  const type = async (text: string) => {
    input().value = text;
    input().dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(TaskFilter);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('na start pokazuje chipy statusów i licznik, bez przycisku czyszczenia', () => {
    expect(chips().map((chip) => chip.textContent?.trim())).toEqual([
      'To do',
      'In progress',
      'Done',
    ]);
    expect(pressed()).toEqual(['false', 'false', 'false']);
    expect(summary()).toBe('Pokazano 7 z 7 zadań');
    expect(clearButton()).toBeNull();
  });

  it('aktualizuje licznik po wpisaniu tekstu', async () => {
    await type('load');

    expect(summary()).toBe('Pokazano 2 z 7 zadań');
    expect(clearButton()).not.toBeNull();
  });

  it('pozwala zaznaczyć kilka statusów naraz', async () => {
    chips()[0].click();
    chips()[2].click();
    await fixture.whenStable();

    expect(pressed()).toEqual(['true', 'false', 'true']);
    expect(summary()).toBe('Pokazano 5 z 7 zadań');
  });

  it('przycisk czyści filtry, znika i oddaje fokus wyszukiwarce', async () => {
    await type('load');
    chips()[1].click();
    await fixture.whenStable();
    expect(summary()).toBe('Pokazano 1 z 7 zadań');

    clearButton()!.click();
    await fixture.whenStable();

    expect(input().value).toBe('');
    expect(pressed()).toEqual(['false', 'false', 'false']);
    expect(summary()).toBe('Pokazano 7 z 7 zadań');
    expect(clearButton()).toBeNull();
    expect(document.activeElement).toBe(input());
  });
});
