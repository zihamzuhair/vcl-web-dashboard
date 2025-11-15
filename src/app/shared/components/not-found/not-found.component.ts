import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule, ButtonComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="text-center">
        <h1 class="text-9xl font-bold text-gray-800">404</h1>
        <p class="text-2xl font-semibold text-gray-600 mt-4">Page Not Found</p>
        <p class="text-gray-500 mt-2 mb-8">The page you are looking for doesn't exist or has been moved.</p>
        <app-button 
          variant="primary" 
          icon="pi-home"
          [routerLink]="['/dashboard']"
        >
          Go to Dashboard
        </app-button>
      </div>
    </div>
  `,
  styles: []
})
export class NotFoundComponent {}

