# Dark mode

## Co trzeba zrobić

- Przełącznik motywu (jasny / ciemny) w headerze. Miejsce jest oznaczone komentarzem w `src/app/components/header/header.ts`.
- Wybór zapamiętany w `localStorage`.
- Przy pierwszym wejściu motyw zgodny z ustawieniem systemu (`prefers-color-scheme`).

## Wymagania

- Ciemny motyw jako drugi zestaw zmiennych CSS w `src/styles.scss` (np. pod `[data-theme='dark']`). Komponenty nie powinny wymagać zmian w kolorach.
- Stan motywu w signal, w osobnym `ThemeService`.
- Kontrast tekstu czytelny w obu motywach.
- Test serwisu: przełączanie i odczyt z `localStorage`.
