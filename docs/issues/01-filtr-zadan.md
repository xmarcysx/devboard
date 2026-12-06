# Filtr zadań nad tablicą

## Co trzeba zrobić

Nad tablicą dodać pasek filtrów:

- pole wyszukiwania po tytule zadania (bez rozróżniania wielkości liter),
- chipy statusu: To do, In progress, Done. Można zaznaczyć kilka naraz. Brak zaznaczenia oznacza wszystkie statusy,
- licznik „Pokazano X z Y zadań”,
- przycisk „Wyczyść filtry”, widoczny tylko wtedy, gdy jakiś filtr jest aktywny.

Kolumny, które po filtrowaniu nie mają zadań, pokazują pusty stan, a nie znikają.

## Wymagania

- Stan filtrów w signals, w serwisie albo w osobnym `TaskFilterService`.
- Zgodnie z AGENTS.md: standalone, OnPush, `input()` / `output()`, nowy control flow.
- Testy: filtrowanie po tekście, po statusie, po obu naraz i czyszczenie filtrów.
- Ma dobrze wyglądać. Spójnie z resztą UI, z kolorami ze zmiennych CSS.

Miejsce na filtr jest oznaczone komentarzem w `src/app/app.html`.
