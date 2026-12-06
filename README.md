# DevBoard

Mała tablica zadań w Angularze 22. Demo projekt do filmu o T3 Code: trzech agentów AI (Claude Code, Codex, Cursor) pracuje na nim równolegle.

## Start

```bash
npm ci
npx ng serve --port 4200
```

Aplikacja działa pod http://localhost:4200.

| Komenda | Co robi |
| --- | --- |
| `npx ng test --watch=false` | Testy (Vitest) |
| `npx ng lint` | Lint (angular-eslint) |
| `npx ng build` | Build produkcyjny |

## Pierwsze uruchomienie repo (jednorazowo)

```bash
mkdir -p .github/workflows && mv ci.yml .github/workflows/ci.yml
git init -b main
git add .
git commit -m "DevBoard: stan startowy"
git tag start
```

Potem utwórz repo na GitHubie (może być publiczne, bo link idzie do opisu filmu) i wypchnij:

```bash
git remote add origin git@github.com:<twoj-login>/devboard.git
git push -u origin main --tags
```

## Reset między podejściami do nagrania

```bash
git reset --hard start
git clean -fd
```

## Zadania do filmu

Treść trzech issues jest w `docs/issues/`. Wklej je na GitHubie jako issues #1, #2 i #3:

1. `01-filtr-zadan.md`: filtr zadań (wyścig trzech agentów)
2. `02-dark-mode.md`: dark mode (scena z przeglądarką)
3. `03-bug-relative-date.md`: bug w pipe (plan mode i checkpointy)

## CI

Plik workflow leży na razie w `ci.yml` w katalogu głównym, bo folder `.github` trzeba utworzyć ręcznie. Przenieś go jednorazowo, przed pierwszym commitem:

```bash
mkdir -p .github/workflows && mv ci.yml .github/workflows/ci.yml
```

Po przeniesieniu `.github/workflows/ci.yml` odpala na każdym pull requeście i pushu do `main` trzy osobne checki: Lint, Testy i Build. Na PR-ze widać je jako trzy pozycje, co przydaje się w scenie 7 filmu (pilnowanie PR-a przez agenta).

## Pliki dla agentów

- `AGENTS.md`: wspólne zasady dla wszystkich agentów
- `CLAUDE.md`: odsyła Claude Code do `AGENTS.md`
- `t3.json`: akcje projektu w T3 Code (Install, Dev server, Testy, Lint)
