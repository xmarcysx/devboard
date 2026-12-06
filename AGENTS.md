# Zasady dla agentów AI w projekcie DevBoard

Ten plik czytają wszyscy agenci: Claude Code, Codex i Cursor. Trzymaj się tych zasad przy każdej zmianie.

## Projekt

DevBoard to mała tablica zadań w Angularze 22. Bez backendu: dane trzyma `TaskService` w `src/app/services/task.service.ts`.

## Komendy

- Instalacja: `npm ci`
- Serwer deweloperski: `npx ng serve --port 4200`
- Testy (Vitest): `npx ng test --watch=false`
- Lint: `npx ng lint`
- Build: `npx ng build`

Przed zakończeniem zadania uruchom testy i lint. Oba muszą przechodzić.

## Architektura i styl kodu

- Tylko standalone components. Żadnych NgModule.
- Stan trzymamy w signals (`signal`, `computed`). Nie używaj `BehaviorSubject` do stanu komponentów ani serwisów.
- Wejścia i wyjścia komponentów przez `input()` i `output()`, nie dekoratory `@Input` / `@Output`.
- Nowy control flow w szablonach: `@if`, `@for`, `@switch`. Nie używaj `*ngIf` ani `*ngFor`.
- Każdy komponent ma `changeDetection: ChangeDetectionStrategy.OnPush`.
- Wstrzykiwanie zależności przez `inject()`, nie przez konstruktor.
- Nazwy plików bez sufiksu `.component`: `task-card.ts`, `task-card.html`, `task-card.scss`.
- Kolory i odstępy tylko przez zmienne CSS z `src/styles.scss`. Nie wpisuj kolorów na sztywno w komponentach.

## Testy

- Każda nowa funkcja i każda poprawka błędu dostaje test w pliku `*.spec.ts` obok kodu.
- Przy poprawce błędu najpierw napisz test, który go odtwarza, potem poprawkę.

## Teksty w UI

- Interfejs jest po polsku, poza nazwami statusów (To do, In progress, Done).
- Komunikaty krótkie i konkretne.
