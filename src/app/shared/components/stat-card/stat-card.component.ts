import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 fade-in">
      <div class="flex items-center justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-gray-600 mb-1">{{ label }}</p>
          <p class="text-3xl font-bold text-gray-900 mb-2">{{ formatValue(value) }}</p>
          <div class="flex items-center mt-2" *ngIf="trend !== undefined">
            <i 
              [class]="trendDirection === 'up' ? 'pi pi-arrow-up' : 'pi pi-arrow-down'"
              [ngClass]="{
                'text-green-500': trendDirection === 'up',
                'text-red-500': trendDirection === 'down'
              }"
              class="text-xs mr-1"
            ></i>
            <span 
              [ngClass]="{
                'text-green-600': trendDirection === 'up',
                'text-red-600': trendDirection === 'down'
              }"
              class="text-sm font-medium"
            >
              {{ trend }}%
            </span>
            <span class="text-gray-500 text-sm ml-2">vs last month</span>
          </div>
        </div>
        <div 
          class="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ml-4"
          [style.background-color]="color + '20'"
        >
          <i [class]="'pi ' + icon" [style.color]="color" class="text-2xl"></i>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    
    .bg-white {
      min-height: 140px;
    }
  `]
})
export class StatCardComponent {
  @Input() value!: number;
  @Input() label!: string;
  @Input() trend?: number;
  @Input() trendDirection?: 'up' | 'down';
  @Input() icon!: string;
  @Input() color!: string;

  formatValue(value: number): string {
    if (this.label.toLowerCase().includes('revenue')) {
      return '$' + value.toLocaleString();
    }
    if (this.label.toLowerCase().includes('rate')) {
      return value.toFixed(2) + '%';
    }
    return value.toLocaleString();
  }
}

