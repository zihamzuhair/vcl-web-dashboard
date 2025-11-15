import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside 
      class="bg-gray-900 text-white w-64 h-screen fixed lg:sticky lg:top-0 inset-y-0 left-0 transform transition-transform duration-300 ease-in-out z-40"
      [ngClass]="{'translate-x-0': isOpen, '-translate-x-full lg:translate-x-0': !isOpen}"
    >
      <!-- Logo -->
      <div class="p-6 border-b border-gray-800">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <i class="pi pi-chart-bar text-xl"></i>
          </div>
          <div>
            <h2 class="text-xl font-bold">DashBoard</h2>
            <p class="text-xs text-gray-400">Analytics Pro</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="p-4 overflow-y-auto h-[calc(100vh-100px)]">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a
              [routerLink]="item.route"
              routerLinkActive="bg-blue-600 text-white"
              [routerLinkActiveOptions]="{exact: false}"
              class="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 group"
              (click)="onMenuItemClick()"
            >
              <div class="flex items-center space-x-3">
                <i [class]="'pi ' + item.icon" class="text-lg"></i>
                <span class="font-medium">{{ item.label }}</span>
              </div>
              <span 
                *ngIf="item.badge" 
                class="bg-red-500 text-white text-xs px-2 py-1 rounded-full"
              >
                {{ item.badge }}
              </span>
            </a>
          </li>
        </ul>
      </nav>

    </aside>

    <!-- Overlay for mobile -->
    <div 
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
      (click)="closeSidebar.emit()"
    ></div>
  `,
  styles: [`
    aside {
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
      overflow-y: auto;
    }
    
    nav {
      scrollbar-width: thin;
      scrollbar-color: #4b5563 #1f2937;
    }
    
    nav::-webkit-scrollbar {
      width: 6px;
    }
    
    nav::-webkit-scrollbar-track {
      background: #1f2937;
    }
    
    nav::-webkit-scrollbar-thumb {
      background: #4b5563;
      border-radius: 3px;
    }
    
    @media (max-width: 1023px) {
      aside {
        box-shadow: 4px 0 16px rgba(0, 0, 0, 0.2);
      }
    }
  `]
})
export class SidebarComponent {
  @Input() isOpen: boolean = true;
  @Output() closeSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    { label: 'Overview', icon: 'pi-home', route: '/dashboard/overview' },
    { label: 'Analytics', icon: 'pi-chart-line', route: '/dashboard/analytics' },
    { label: 'Reports', icon: 'pi-file', route: '/dashboard/reports', badge: 3 },
    { label: 'Settings', icon: 'pi-cog', route: '/dashboard/settings' }
  ];

  constructor(private router: Router) {}

  onMenuItemClick(): void {
    // Close sidebar on mobile when item is clicked
    if (window.innerWidth < 1024) {
      this.closeSidebar.emit();
    }
  }
}

