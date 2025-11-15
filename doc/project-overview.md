# Project Overview

## Introduction

This is a modern Angular 20 zoneless dashboard application built with clean architecture principles, featuring advanced state management with Signals and SignalStore, reactive data handling with RxJS, and a beautiful UI powered by Tailwind CSS and PrimeNG.

## Architecture

### Three-Layer Architecture

The application follows a clean, modular architecture divided into three main layers:

#### 1. Core Layer (`src/app/core/`)

The core layer contains singleton services, guards, interceptors, and shared models that are used throughout the application.

**Services:**
- `HttpService` - Centralized HTTP communication with backend/mock data
- `AuthService` - Full authentication with mock user data, signup, login, and session persistence
- `ThemeService` - Theme switching (light/dark mode)
- `LoadingService` - Global loading state management

**Guards:**
- `AuthGuard` - Functional guard protecting authenticated routes, redirects to signin

**Interceptors:**
- `HttpErrorInterceptor` - Global error handling with SweetAlert2
- `LoadingInterceptor` - Automatic loading state management

**Models:**
- Type-safe interfaces for all data structures
- `User`, `DashboardStats`, `AnalyticsData`, `Report`, `ChartData`, etc.
- Shared across the application
- Located in `core/models/`

#### 2. Features Layer (`src/app/features/`)

Feature modules are organized by business domain. Each feature is self-contained with its own:

**Dashboard Feature Structure:**
```
dashboard/
├── pages/              # Feature pages
│   ├── overview/          # Dashboard overview page
│   ├── analytics/         # Analytics page with charts
│   ├── reports/           # Reports list page
│   └── settings/          # Settings with sub-pages
│       ├── profile-settings/
│       ├── notifications-settings/
│       ├── appearance-settings/
│       ├── security-settings/
│       ├── account-settings/
│       └── privacy-settings/
├── services/           # Feature-specific services
│   ├── dashboard.service.ts    # RxJS-based data service
│   └── dashboard.store.ts      # SignalStore for state management
└── dashboard.routes.ts # Feature routing configuration
```

**Auth Feature Structure:**
```
auth/
├── pages/              # Authentication pages
│   ├── signin/            # Login page
│   ├── signup/            # Registration page
│   └── reset-password/    # Password reset page
└── auth.routes.ts      # Auth routing configuration
```

#### 3. Shared Layer (`src/app/shared/`)

Reusable components, directives, pipes, and utilities used across features.

**Components:**
- `CardComponent` - Container card with optional title
- `StatCardComponent` - Statistics display with trend indicators
- `ChartWidgetComponent` - Chart.js wrapper with configuration
- `ButtonComponent` - Customizable button with variants
- `NavbarComponent` - Top navigation with search and user menu
- `SidebarComponent` - Side navigation with menu items
- `LayoutComponent` - Main dashboard layout wrapper (moved from dashboard feature)
- `NotFoundComponent` - 404 error page

**Animations:**
- `fadeAnimation` - Fade in/out transition for page entrance
- `slideInAnimation` - Slide in/out transition for sub-pages
- `routeAnimations` - Generic route transition animations

**Pipes:**
- `FormatNumberPipe` - Format large numbers (1000 → 1K)
- `TimeAgoPipe` - Relative time display (2 hours ago)

**Directives:**
- `LoadingDirective` - Conditional rendering based on loading state

**Helpers:**
- `PasswordStrength` - Password strength validation and scoring
- Custom validators for reactive forms (password match, email validation)

## Technology Stack

### Core Technologies
- **Angular 20** - Latest Angular framework with zoneless change detection
- **TypeScript 5.5** - Type-safe development with strict mode
- **RxJS 7.8** - Reactive programming for data streams

### State Management
- **Angular Signals** - Reactive primitives for component state
- **@ngrx/signals** - Signal-based centralized state management

### UI Framework
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **PrimeNG 17** - Rich UI component library
- **PrimeIcons** - Icon library

### Data Visualization
- **Chart.js 4.4** - Flexible charting library
- **ng2-charts** - Angular wrapper for Chart.js

### User Experience
- **SweetAlert2 11** - Beautiful, responsive alerts and modals

## Key Features

### Authentication System

Full mock authentication system with:
- **Signin Page** - Email/password login with "Remember me" and social login UI
- **Signup Page** - Registration with password strength indicator and terms acceptance
- **Reset Password Page** - Password recovery flow
- **Mock User Data** - Pre-configured test users with credentials
- **Session Persistence** - LocalStorage/SessionStorage for session management
- **Form Validation** - Reactive forms with custom validators
- **Auth Guard** - Route protection for authenticated areas

**Pre-configured Mock Users:**
| Email | Password | Role |
|-------|----------|------|
| admin@dashboard.com | Admin123! | Admin |
| demo@example.com | Demo123! | Admin |
| john@example.com | John123! | User |
| jane@example.com | Jane123! | User |

### Zoneless Change Detection

The application uses Angular's experimental zoneless change detection:

```typescript
// app.config.ts
provideExperimentalZonelessChangeDetection()
```

Benefits:
- Better performance (no Zone.js overhead)
- Smaller bundle size
- More predictable change detection
- Works seamlessly with Signals

### Standalone Components

All components are standalone (no NgModules):

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, /* other imports */],
  // ...
})
```

Benefits:
- Simpler mental model
- Better tree-shaking
- Easier lazy loading
- Reduced boilerplate

### Reactive State Management

**Component-Level State (Signals):**
```typescript
export class MyComponent {
  count = signal(0);
  
  increment() {
    this.count.update(c => c + 1);
  }
}
```

**Centralized State (SignalStore):**
```typescript
export const DashboardStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, service = inject(DashboardService)) => ({
    loadData: rxMethod<void>(
      pipe(
        switchMap(() => service.getData()),
        tap((data) => patchState(store, { data }))
      )
    )
  }))
);
```

**Service Layer (RxJS):**
```typescript
export class DashboardService {
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>('/data/dashboard-stats.json');
  }
}
```

### Mock Data Architecture

Mock data is stored in JSON files under `public/data/` and LocalStorage:
- `dashboard-stats.json` - Overview page data
- `analytics-data.json` - Analytics metrics
- `reports.json` - Reports list
- LocalStorage - Mock user accounts and authentication tokens

This approach allows:
- Easy transition to real API
- Offline development
- Fast prototyping
- Predictable data
- Session persistence across browser refreshes

## Routing Strategy

### Lazy Loading

All feature routes are lazy-loaded for optimal performance:

```typescript
{
  path: 'dashboard',
  loadChildren: () => import('./features/dashboard/dashboard.routes')
    .then(m => m.DASHBOARD_ROUTES)
}
```

### Route Guards

Protected routes use functional guards:

```typescript
// app.routes.ts
{
  path: 'dashboard',
  canActivate: [authGuard],
  loadChildren: () => import('./features/dashboard/dashboard.routes')
    .then(m => m.DASHBOARD_ROUTES)
}

// Unauthenticated routes
{
  path: 'auth',
  loadChildren: () => import('./features/auth/auth.routes')
    .then(m => m.AUTH_ROUTES)
}
```

### Route Animations

Smooth page transitions using Angular animations:
- **Fade Animation** - For main page entrance
- **Slide Animation** - For nested sub-pages
- Configured in `shared/animations/route-animations.ts`

## HTTP Interceptors

### Error Interceptor

Automatically handles HTTP errors and displays user-friendly messages:

```typescript
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: errorMessage
      });
      return throwError(() => error);
    })
  );
};
```

### Loading Interceptor

Automatically manages loading state for all HTTP requests:

```typescript
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  loadingService.show();
  return next(req).pipe(
    finalize(() => loadingService.hide())
  );
};
```

## Styling Strategy

### Tailwind CSS

Used for:
- Layout and spacing utilities
- Responsive breakpoints
- Color utilities
- Flexbox and Grid layouts
- Hover states and transitions

### SCSS

Used for:
- Component-specific styles
- Complex animations
- Custom scrollbars
- Feature-specific CSS

**CSS Organization:**
- `styles.scss` - Global/common styles and PrimeNG overrides only
- Component SCSS files - Feature-specific and component-specific styles
- Separate HTML files for all non-reusable components

### PrimeNG Theming

PrimeNG components use the Lara Light Blue theme with extensive custom overrides for:
- Tables
- Forms
- Buttons
- Dialogs
- Dropdowns
- Tabs
- Input fields

## Performance Optimizations

1. **Zoneless Change Detection** - Eliminates Zone.js overhead
2. **Lazy Loading** - Features loaded on-demand
3. **Standalone Components** - Better tree-shaking
4. **Signals** - Efficient reactivity without dirty checking
5. **OnPush-like Behavior** - Automatic with Signals
6. **Code Splitting** - Separate bundles per route

## Build Configuration

### Development
```bash
npm start
```
- Source maps enabled
- No optimization
- Fast rebuilds

### Production
```bash
npm run build
```
- Full optimization
- Tree-shaking
- Minification
- Hash-based cache busting

## Testing Strategy

### Unit Tests
- Jasmine + Karma
- Component testing with TestBed
- Service testing with HttpTestingController

### E2E Tests
- Can be added with Cypress or Playwright

## Recent Updates

### Authentication Module (Completed)
- ✅ Signin, Signup, and Reset Password pages
- ✅ Mock authentication with pre-configured users
- ✅ Session persistence with LocalStorage
- ✅ Password strength validator
- ✅ Custom form validators
- ✅ Auth guard implementation

### Settings Redesign (Completed)
- ✅ Tile-based navigation replacing tabs
- ✅ Six settings sections: Profile, Notifications, Appearance, Security, Account, Privacy
- ✅ Full implementations for all settings pages
- ✅ Route animations for smooth transitions
- ✅ Responsive mobile-friendly design

### Architecture Improvements (Completed)
- ✅ Layout component moved to shared folder
- ✅ Separate HTML files for all non-reusable components
- ✅ CSS organization: feature styles in component SCSS, global in styles.scss
- ✅ Animation system for route transitions

## Future Enhancements

1. Real API integration
2. Dark mode implementation (UI ready, needs activation logic)
3. Internationalization (i18n)
4. Progressive Web App (PWA) features
5. Server-Side Rendering (SSR)
6. Advanced data visualization
7. Real-time updates with WebSockets
8. Email verification for signup
9. Two-factor authentication
10. User profile image upload

