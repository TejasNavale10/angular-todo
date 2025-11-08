import { Component, input, computed } from '@angular/core';
import { Todo } from '../../../core/services/todo.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-container">
      <div class="stat-item">
        <span class="stat-number">{{ total() }}</span>
        <span class="stat-label">Total</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ completed() }}</span>
        <span class="stat-label">Completed</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ pending() }}</span>
        <span class="stat-label">Pending</span>
      </div>
      @if (overdue() > 0) {
        <div class="stat-item stat-overdue">
          <span class="stat-number">{{ overdue() }}</span>
          <span class="stat-label">Overdue</span>
        </div>
      }
    </div>
  `,
  styleUrls: ['./todo-stats.component.scss']
})
export class TodoStatsComponent {
  todos = input.required<Todo[]>();

  total = computed(() => this.todos().length);
  
  completed = computed(() => 
    this.todos().filter(todo => todo.completed).length
  );
  
  pending = computed(() => 
    this.todos().filter(todo => !todo.completed).length
  );
  
  overdue = computed(() => 
    this.todos().filter(todo => 
      todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed
    ).length
  );
}