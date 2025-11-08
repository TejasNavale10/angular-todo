import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Todo } from '../../../core/services/todo.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="todoForm" (ngSubmit)="onSubmit()" class="todo-form">
      <div class="form-group">
        <label for="title">Title *</label>
        <input
          id="title"
          type="text"
          formControlName="title"
          placeholder="What needs to be done?"
          class="form-control"
        />
        @if (todoForm.get('title')?.invalid && todoForm.get('title')?.touched) {
          <div class="error">Title is required</div>
        }
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          formControlName="description"
          placeholder="Additional details..."
          class="form-control"
          rows="3"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="priority">Priority</label>
          <select id="priority" formControlName="priority" class="form-control">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div class="form-group">
          <label for="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            formControlName="dueDate"
            class="form-control"
          />
        </div>
      </div>

      <button
        type="submit"
        [disabled]="todoForm.invalid"
        class="btn btn-primary"
      >
        Add Todo
      </button>
    </form>
  `,
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent {
  private fb = inject(FormBuilder);
  
  todoAdded = output<Omit<Todo, 'id' | 'createdAt'>>();

  todoForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(1)]],
    description: [''],
    priority: ['medium'],
    dueDate: ['']
  });

  onSubmit(): void {
    if (this.todoForm.valid) {
      const formValue = this.todoForm.value;
      
      this.todoAdded.emit({
        title: formValue.title.trim(),
        description: formValue.description?.trim() || undefined,
        priority: formValue.priority,
        dueDate: formValue.dueDate ? new Date(formValue.dueDate) : undefined,
        completed: false
      });

      this.todoForm.reset({
        priority: 'medium',
        dueDate: ''
      });
    }
  }
}