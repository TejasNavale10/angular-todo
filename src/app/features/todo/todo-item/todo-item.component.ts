import { Component, input, output } from '@angular/core';
import { Todo } from '../../../core/services/todo.service';
import { CommonModule, DatePipe } from '@angular/common';
import { PriorityBadgeComponent } from '../priority-badge/priority-badge.component';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, PriorityBadgeComponent, DatePipe],
  template: `
    <div class="todo-item" [class.completed]="todo().completed">
      <div class="todo-content">
        <div class="todo-header">
          <input
            type="checkbox"
            [checked]="todo().completed"
            (change)="onToggle()"
            class="todo-checkbox"
          />
          <h3 class="todo-title">{{ todo().title }}</h3>
          <app-priority-badge [priority]="todo().priority" />
        </div>

        @if (todo().description) {
          <p class="todo-description">{{ todo().description }}</p>
        }

        <div class="todo-meta">
          <span class="created-date">
            Created: {{ todo().createdAt | date:'medium' }}
          </span>
          
          @if (todo().dueDate) {
            <span 
              class="due-date" 
              [class.overdue]="isOverdue()"
            >
              Due: {{ todo().dueDate | date:'mediumDate' }}
            </span>
          }
        </div>
      </div>

      <div class="todo-actions">
        <button (click)="onToggle()" class="btn btn-sm">
          {{ todo().completed ? 'Undo' : 'Complete' }}
        </button>
        <button (click)="onDelete()" class="btn btn-sm btn-danger">
          Delete
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./todo-item.component.scss']
})
export class TodoItemComponent {
  todo = input.required<Todo>();
  
  toggle = output<string>();
  delete = output<string>();

  onToggle(): void {
    this.toggle.emit(this.todo().id);
  }

  onDelete(): void {
    this.delete.emit(this.todo().id);
  }

  isOverdue(): boolean {
    const dueDate = this.todo().dueDate;
    return dueDate ? new Date(dueDate) < new Date() && !this.todo().completed : false;
  }
}