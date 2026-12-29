import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Board } from './components/board/board';
import { Header } from './components/header/header';
import { TaskFilter } from './components/task-filter/task-filter';

@Component({
  selector: 'app-root',
  imports: [Header, TaskFilter, Board],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {}
