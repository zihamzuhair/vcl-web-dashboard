import { Component, Output, EventEmitter, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bg-white shadow-sm border-b border-gray-200 px-4 py-3 z-50">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <button 
            (click)="toggleSidebar.emit()"
            class="lg:hidden text-gray-600 hover:text-gray-900 mr-4"
          >
            <i class="pi pi-bars text-xl"></i>
          </button>
          <h1 class="text-xl font-bold text-gray-900">Dashboard</h1>
        </div>
        
        <div class="flex items-center space-x-4">
          <!-- Search -->
          <div class="hidden md:block">
            <div class="relative">
              <input 
                type="text" 
                placeholder="Search..." 
                class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
              <i class="pi pi-search absolute left-3 top-3 text-gray-400"></i>
            </div>
          </div>

          <!-- Theme Toggle -->
          <button 
            (click)="toggleTheme()"
            class="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
            title="Toggle theme"
          >
            <i [class]="themeIcon()" class="text-xl"></i>
          </button>

          <!-- Notifications -->
          <button class="text-gray-600 hover:text-gray-900 relative p-2 rounded-lg hover:bg-gray-100">
            <i class="pi pi-bell text-xl"></i>
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <!-- User Menu -->
          <div class="flex items-center space-x-3">
            <img 
              [src]="user()?.avatar || ''" 
              [alt]="user()?.name"
              class="w-9 h-9 rounded-full"
            />
            <div class="hidden md:block">
              <p class="text-sm font-medium text-gray-900">{{ user()?.name }}</p>
              <p class="text-xs text-gray-500">{{ user()?.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      backdrop-filter: blur(10px);
      background-color: rgba(255, 255, 255, 0.95);
    }
    
    button:focus {
      outline: 2px solid transparent;
      outline-offset: 2px;
    }
    
    input:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    .relative i {
      pointer-events: none;
    }
  `]
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  user = computed(() => this.authService.currentUser());
  themeIcon = computed(() => 
    this.themeService.theme() === 'light' ? 'pi pi-moon' : 'pi pi-sun'
  );

  constructor(
    private authService: AuthService,
    private themeService: ThemeService
  ) {}

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}

