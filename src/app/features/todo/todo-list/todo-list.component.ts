import { Component, inject, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService, Todo } from '../../../core/services/todo.service';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { TodoItemComponent } from '../todo-item/todo-item.component';
import { TodoStatsComponent } from '../todo-stats/todo-stats.component';

type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoItemComponent, TodoStatsComponent],
  template: `
    <div class="todo-container">
      <header class="todo-header">
        <h1>Angular 20 Todo List</h1>
        <p>Modern, reactive todo application</p>
      </header>

      <app-todo-stats [todos]="todos()" />
      
      <div class="todo-controls">
        <div class="filter-buttons">
          <button
            *ngFor="let filter of filters"
            (click)="currentFilter.set(filter)"
            [class.active]="currentFilter() === filter"
            class="btn btn-sm"
          >
            {{ filter | titlecase }}
          </button>
        </div>
      </div>

      <app-todo-form (todoAdded)="onTodoAdded($event)" />

      <div class="todo-list">
        @for (todo of filteredTodos(); track todo.id) {
          <app-todo-item
            [todo]="todo"
            (toggle)="onTodoToggle($event)"
            (delete)="onTodoDelete($event)"
          />
        } @empty {
          <div class="empty-state">
            <p>No todos found. Add a new task above!</p>
          </div>
        }
      </div>
    </div>
  `,
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  private todoService = inject(TodoService);

  todos = signal<Todo[]>([]);
  currentFilter = signal<FilterType>('all');
  
  filters: FilterType[] = ['all', 'active', 'completed'];

  filteredTodos = computed(() => {
    const filter = this.currentFilter();
    const todos = this.todos();

    return todos.filter(todo => {
      switch (filter) {
        case 'active':
          return !todo.completed;
        case 'completed':
          return todo.completed;
        default:
          return true;
      }
    });
  });

  ngOnInit(): void {
    this.todoService.todos$.subscribe(todos => {
      this.todos.set(todos);
    });
  }

  onTodoAdded(todoData: Omit<Todo, 'id' | 'createdAt'>): void {
    this.todoService.addTodo(todoData);
  }

  onTodoToggle(id: string): void {
    this.todoService.toggleTodo(id);
  }

  onTodoDelete(id: string): void {
    this.todoService.deleteTodo(id);
  }
}