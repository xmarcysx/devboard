# Bug: pipe relativeDate źle liczy dni na przełomie miesiąca

## Co się dzieje

Pipe `relativeDate` (`src/app/pipes/relative-date.pipe.ts`) porównuje tylko numer dnia w miesiącu (`getDate()`), bez miesiąca i roku.

Przykłady błędnych wyników:

| Dzisiaj | Data zadania | Jest | Powinno być |
| --- | --- | --- | --- |
| 1 grudnia | 30 listopada | 30.11 | wczoraj |
| 5 grudnia | 29 listopada | 29.11 | 6 dni temu |
| 1 grudnia | 1 listopada | dzisiaj | 01.11 |

Na tablicy błąd widać od razu, jeśli któreś zadanie jest z poprzedniego miesiąca.

## Co trzeba zrobić

1. Najpierw test w `relative-date.pipe.spec.ts`, który odtwarza błąd na przełomie miesiąca.
2. Poprawka: liczyć różnicę w pełnych dniach kalendarzowych (od północy do północy), a nie po numerze dnia.
3. Wszystkie dotychczasowe testy dalej przechodzą.
