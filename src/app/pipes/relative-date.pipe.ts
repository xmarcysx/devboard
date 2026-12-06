import { Pipe, PipeTransform } from '@angular/core';

/**
 * Zamienia datę na krótki, czytelny opis względem dzisiaj:
 * "dzisiaj", "wczoraj", "3 dni temu" albo data w formacie dd.mm.
 */
@Pipe({ name: 'relativeDate' })
export class RelativeDatePipe implements PipeTransform {
  transform(value: Date | string | null | undefined, now: Date = new Date()): string {
    if (!value) {
      return '';
    }

    const date = new Date(value);
    const diffDays = now.getDate() - date.getDate();

    if (diffDays === 0) {
      return 'dzisiaj';
    }

    if (diffDays === 1) {
      return 'wczoraj';
    }

    if (diffDays > 1 && diffDays < 7) {
      return `${diffDays} dni temu`;
    }

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${day}.${month}`;
  }
}
