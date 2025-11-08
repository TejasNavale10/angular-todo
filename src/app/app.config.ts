import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter([
      { 
        path: '', 
        loadChildren: () => import('./features/todo/todo.module').then(m => m.TodoModule) 
      }
    ])
  ]
};