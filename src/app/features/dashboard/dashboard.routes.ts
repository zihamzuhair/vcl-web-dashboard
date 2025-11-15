import { Routes } from '@angular/router';
import { LayoutComponent } from '@shared/components/layout/layout.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full'
      },
      {
        path: 'overview',
        loadComponent: () => import('./pages/overview/overview.component').then(m => m.OverviewComponent)
      },
      {
        path: 'analytics',
        loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./pages/reports/reports.component').then(m => m.ReportsComponent)
      },
      {
        path: 'settings',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent)
          },
          {
            path: 'profile',
            loadComponent: () => import('./pages/settings/profile-settings/profile-settings.component').then(m => m.ProfileSettingsComponent)
          },
          {
            path: 'notifications',
            loadComponent: () => import('./pages/settings/notifications-settings/notifications-settings.component').then(m => m.NotificationsSettingsComponent)
          },
          {
            path: 'appearance',
            loadComponent: () => import('./pages/settings/appearance-settings/appearance-settings.component').then(m => m.AppearanceSettingsComponent)
          },
          {
            path: 'security',
            loadComponent: () => import('./pages/settings/security-settings/security-settings.component').then(m => m.SecuritySettingsComponent)
          },
          {
            path: 'account',
            loadComponent: () => import('./pages/settings/account-settings/account-settings.component').then(m => m.AccountSettingsComponent)
          },
          {
            path: 'privacy',
            loadComponent: () => import('./pages/settings/privacy-settings/privacy-settings.component').then(m => m.PrivacySettingsComponent)
          }
        ]
      }
    ]
  }
];

