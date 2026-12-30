# DevBoard

Mała tablica zadań w Angularze 22: standalone components, signals, bez backendu. To projekt z filmu o T3 Code, w którym dwóch agentów AI, Claude Code i Grok Build (dawny Cursor), dostaje to samo zadanie w tym samym momencie.

## Start

Potrzebujesz Node.js 22.

```bash
git clone https://github.com/xmarcysx/devboard.git
cd devboard
npm ci
npx ng serve --port 4200
```

Aplikacja działa pod http://localhost:4200.

| Komenda | Co robi |
| --- | --- |
| `npx ng test --watch=false` | Testy (Vitest) |
| `npx ng lint` | Lint (angular-eslint) |
| `npx ng build` | Build produkcyjny |

## Powtórz pojedynek z filmu

Na `main` jest już filtr zadań, czyli wynik zwycięzcy. Stan sprzed pojedynku to pierwszy commit:

```bash
git switch -c pojedynek fc14107
```

Potem otwórz dwa wątki w T3 Code, każdy na osobnym worktree z gałęzi `pojedynek`, i wklej w obu ten sam prompt:

```text
Zrób zadanie z docs/issues/01-filtr-zadan.md: filtr zadań nad tablicą (wyszukiwarka po tytule, chipy statusu, licznik i przycisk „Wyczyść filtry”). Trzymaj się zasad z AGENTS.md, dopisz testy, a na koniec uruchom testy i lint.
```

## Zadania

| Plik | Zadanie | Stan na `main` |
| --- | --- | --- |
| [`01-filtr-zadan.md`](docs/issues/01-filtr-zadan.md) | Filtr zadań nad tablicą | zrobione w [PR #1](https://github.com/xmarcysx/devboard/pull/1) |
| [`02-dark-mode.md`](docs/issues/02-dark-mode.md) | Dark mode | do zrobienia |
| [`03-bug-relative-date.md`](docs/issues/03-bug-relative-date.md) | Bug w pipe `relativeDate` na przełomie miesiąca | do zrobienia |

Dwa ostatnie zostały celowo, możesz je zlecić swojemu agentowi.

## Pliki dla agentów

- `AGENTS.md`: wspólne zasady dla wszystkich agentów
- `CLAUDE.md`: odsyła Claude Code do `AGENTS.md`
- `t3.json`: akcje projektu w T3 Code (Install, Dev server, Testy, Lint)

## CI

Każdy pull request i push do `main` uruchamia trzy osobne checki: Lint, Testy i Build.

---

Projekt nie jest powiązany z T3 Tools.
