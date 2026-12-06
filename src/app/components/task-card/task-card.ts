import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { BOARD_COLUMNS, Task, TaskStatus } from '../../models/task';
import { RelativeDatePipe } from '../../pipes/relative-date.pipe';

@Component({
  selector: 'app-task-card',
  imports: [RelativeDatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  readonly task = input.required<Task>();
  readonly move = output<TaskStatus>();

  private readonly columnIndex = computed(() =>
    BOARD_COLUMNS.findIndex((column) => column.status === this.task().status),
  );

  protected readonly previousStatus = computed(
    () => BOARD_COLUMNS[this.columnIndex() - 1]?.status ?? null,
  );

  protected readonly nextStatus = computed(
    () => BOARD_COLUMNS[this.columnIndex() + 1]?.status ?? null,
  );
}
