import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Board } from './components/board/board';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [Header, Board],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {}
