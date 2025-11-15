import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300" [class]="customClass">
      <div *ngIf="title" class="mb-4">
        <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
      </div>
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class CardComponent {
  @Input() title?: string;
  @Input() customClass?: string;
}

