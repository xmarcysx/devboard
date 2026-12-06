import { RelativeDatePipe } from './relative-date.pipe';

describe('RelativeDatePipe', () => {
  const pipe = new RelativeDatePipe();
  const now = new Date(2026, 11, 15, 12, 0);

  it('zwraca pusty tekst dla braku wartości', () => {
    expect(pipe.transform(null, now)).toBe('');
  });

  it('zwraca "dzisiaj" dla dzisiejszej daty', () => {
    expect(pipe.transform(new Date(2026, 11, 15, 8, 30), now)).toBe('dzisiaj');
  });

  it('zwraca "wczoraj" dla wczorajszej daty', () => {
    expect(pipe.transform(new Date(2026, 11, 14, 20, 0), now)).toBe('wczoraj');
  });

  it('zwraca liczbę dni dla dat z ostatniego tygodnia', () => {
    expect(pipe.transform(new Date(2026, 11, 11), now)).toBe('4 dni temu');
  });

  it('zwraca datę dd.mm dla starszych dat', () => {
    expect(pipe.transform(new Date(2026, 11, 1), now)).toBe('01.12');
  });
});
