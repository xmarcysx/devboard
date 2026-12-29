import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { BOARD_COLUMNS } from '../../models/task';
import { TaskFilterService } from '../../services/task-filter.service';

@Component({
  selector: 'app-task-filter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.scss',
})
export class TaskFilter {
  protected readonly filter = inject(TaskFilterService);
  protected readonly statusOptions = BOARD_COLUMNS;

  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');

  protected onClear(): void {
    this.filter.clear();
    // Przycisk znika po kliknięciu, więc fokus wraca do wyszukiwarki.
    this.searchInput().nativeElement.focus();
  }
}
