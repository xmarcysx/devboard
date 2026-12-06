import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <div class="brand">
        <span class="logo" aria-hidden="true"></span>
        <span class="name">DevBoard</span>
      </div>
      <p class="summary">{{ taskService.openCount() }} otwartych zadań</p>
      <div class="actions">
        <!-- Miejsce na przełącznik motywu (issue #2) -->
      </div>
    </header>
  `,
  styles: `
    .header {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 20px 32px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .logo {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
    }
    .name {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .summary {
      margin: 0;
      color: var(--text-muted);
      font-size: 14px;
    }
    .actions {
      margin-left: auto;
    }
  `,
})
export class Header {
  protected readonly taskService = inject(TaskService);
}
