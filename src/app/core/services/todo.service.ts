import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})

export class TodoService {
  private initialState: TodoState = {
    todos: [],
    loading: false,
    error: null
  };

  private state$ = new BehaviorSubject<TodoState>(this.initialState);

  get todos$(): Observable<Todo[]> {
    return this.state$.pipe(map(state => state.todos));
  }

  get completedTodos$(): Observable<Todo[]> {
    return this.todos$.pipe(
      map(todos => todos.filter(todo => todo.completed))
    );
  }

  get pendingTodos$(): Observable<Todo[]> {
    return this.todos$.pipe(
      map(todos => todos.filter(todo => !todo.completed))
    );
  }

  addTodo(todo: Omit<Todo, 'id' | 'createdAt'>): void {
    const newTodo: Todo = {
      ...todo,
      id: this.generateId(),
      createdAt: new Date()
    };

    const currentState = this.state$.value;
    this.state$.next({
      ...currentState,
      todos: [...currentState.todos, newTodo]
    });
  }

  updateTodo(id: string, updates: Partial<Todo>): void {
    const currentState = this.state$.value;
    const updatedTodos = currentState.todos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    );

    this.state$.next({
      ...currentState,
      todos: updatedTodos
    });
  }

  deleteTodo(id: string): void {
    const currentState = this.state$.value;
    const filteredTodos = currentState.todos.filter(todo => todo.id !== id);

    this.state$.next({
      ...currentState,
      todos: filteredTodos
    });
  }

  toggleTodo(id: string): void {
    const currentState = this.state$.value;
    const updatedTodos = currentState.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    this.state$.next({
      ...currentState,
      todos: updatedTodos
    });
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}