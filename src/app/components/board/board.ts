import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskStatus } from '../../models/task';
import { TaskService } from '../../services/task.service';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-board',
  imports: [TaskCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  protected readonly taskService = inject(TaskService);

  protected onMove(id: number, status: TaskStatus): void {
    this.taskService.moveTask(id, status);
  }
}
