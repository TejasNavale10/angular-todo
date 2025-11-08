import { Component, input, computed } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Todo } from '../../../core/services/todo.service';

@Component({
  selector: 'app-priority-badge',
  template: `
    <span class="priority-badge" [class]="priorityClass()">
      {{ priority() | titlecase }}
    </span>
  `,
  styleUrls: ['./priority-badge.component.scss'],
  imports: [TitleCasePipe]
})

export class PriorityBadgeComponent {
  priority = input.required<Todo['priority']>();

  priorityClass = computed(() => `priority-${this.priority()}`);
}