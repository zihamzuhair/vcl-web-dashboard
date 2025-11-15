# Angular 20 Zoneless Dashboard Application

A modern, feature-rich dashboard application built with Angular 20, featuring zoneless change detection, signal-based state management, full authentication system, and a beautiful responsive UI.

![Angular](https://img.shields.io/badge/Angular-20-red?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Technologies
- **Angular 20** with experimental zoneless change detection
- **Standalone Components** - No NgModules architecture
- **Angular Signals** for fine-grained reactivity
- **SignalStore (@ngrx/signals)** for centralized state management
- **RxJS** for reactive data streams
- **Tailwind CSS** for utility-first styling
- **PrimeNG** for rich UI components
- **Chart.js** for beautiful data visualizations
- **SweetAlert2** for elegant alerts and dialogs

### Application Features
- ✅ **Full Authentication System** (Signin, Signup, Password Reset)
- ✅ **Mock User Data** with session persistence
- ✅ **Dashboard Overview** with real-time statistics
- ✅ **Analytics Page** with comprehensive charts
- ✅ **Reports Management** with advanced table features
- ✅ **Settings Module** with 6 sub-sections (Profile, Notifications, Appearance, Security, Account, Privacy)
- ✅ **Route Animations** for smooth page transitions
- ✅ **Responsive Mobile-First Design**
- ✅ **Clean Architecture** with separation of concerns

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                     # Core application services and utilities
│   │   ├── services/             # Auth, HTTP, Theme, Loading services
│   │   ├── guards/               # Auth guard for route protection
│   │   ├── interceptors/         # HTTP error and loading interceptors
│   │   ├── models/               # TypeScript interfaces and types
│   │   └── helpers/              # Validators and utilities
│   ├── features/                 # Feature modules
│   │   ├── auth/                 # Authentication feature
│   │   │   ├── pages/            # Signin, Signup, Reset Password
│   │   │   └── auth.routes.ts
│   │   └── dashboard/            # Dashboard feature
│   │       ├── pages/            # Overview, Analytics, Reports, Settings
│   │       │   └── settings/     # Settings with 6 sub-pages
│   │       ├── services/         # Dashboard service and store
│   │       └── dashboard.routes.ts
│   ├── shared/                   # Shared components and utilities
│   │   ├── components/           # Reusable UI components
│   │   │   ├── card/
│   │   │   ├── chart-widget/
│   │   │   ├── button/
│   │   │   ├── stat-card/
│   │   │   ├── navbar/
│   │   │   ├── sidebar/
│   │   │   ├── layout/           # Main layout wrapper
│   │   │   └── not-found/
│   │   ├── animations/           # Route animations
│   │   ├── directives/           # Custom directives
│   │   ├── pipes/                # Format number, time ago pipes
│   │   └── utils/                # Utility functions
│   └── app.routes.ts
├── doc/                          # Comprehensive documentation
│   ├── project-overview.md
│   ├── component-guide.md
│   ├── state-management.md
│   ├── setup-guide.md
│   ├── project-rules.md
│   └── CHANGELOG.md
├── public/data/                  # Mock JSON data
└── CREDENTIALS.md                # Test user credentials
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18.19.0 or higher
- npm 10.0.0 or higher
- Angular CLI 19.0.0 or higher

### Installation

1. **Clone or download the project**

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server:**
   ```bash
   npm start
   # or
   ng serve --open
   ```

4. **Navigate to:**
   ```
   http://localhost:4200
   ```

5. **Login with test credentials:**
   - Email: `demo@example.com`
   - Password: `Demo123!`

See `CREDENTIALS.md` for all available test users.

## 📊 Application Modules

### 🔐 Authentication (`/auth`)
- **Signin** - Email/password login with "Remember me"
- **Signup** - Registration with password strength indicator
- **Reset Password** - Password recovery flow
- Session persistence with LocalStorage/SessionStorage
- Form validation with custom validators
- Mock user authentication system

**Test Credentials:**
| Email | Password | Role |
|-------|----------|------|
| admin@dashboard.com | Admin123! | Admin |
| demo@example.com | Demo123! | Admin |
| john@example.com | John123! | User |
| jane@example.com | Jane123! | User |

### 📈 Dashboard (`/dashboard`)

#### Overview
- Real-time statistics (Revenue, Sales, Users, Conversion Rate)
- Revenue trend line chart
- Sales by category doughnut chart
- Recent activities timeline
- Responsive stat cards with trend indicators

#### Analytics
- Real-time metrics with auto-refresh
- Traffic overview multi-line chart
- User acquisition bar chart
- Device statistics doughnut chart
- Conversion funnel visualization
- Geographic data table with pagination

#### Reports
- Advanced PrimeNG DataTable
- Search, filter, sort, and pagination
- Generate, download, view, and delete actions
- Status badges (Completed, Processing, Failed)
- Responsive table with mobile support

#### Settings (Tile-Based Navigation)
- **Profile** - Personal information and avatar
- **Notifications** - Email, push, and SMS preferences
- **Appearance** - Theme, language, and display settings
- **Security** - Password management and 2FA
- **Account** - Billing, storage, and preferences
- **Privacy** - Data sharing and privacy controls

Each setting has its own dedicated sub-page with full implementations.

## 🎨 Tech Stack

- **Angular 20** - Latest Angular framework
- **TypeScript 5.5** - Type-safe development
- **Tailwind CSS 3.4** - Utility-first CSS
- **PrimeNG 17** - Rich UI component library
- **Chart.js 4.4** - Interactive charts
- **SweetAlert2 11** - Beautiful alerts
- **@ngrx/signals 18** - Signal-based state management
- **RxJS 7.8** - Reactive programming

## 🏗️ Architecture & Patterns

### 🚀 Zoneless Change Detection
Uses Angular's experimental zoneless mode for better performance:
- No Zone.js overhead
- Smaller bundle size
- More predictable change detection
- Works seamlessly with Signals

### 🎯 State Management
**Three-Layer Approach:**
1. **Component State** - Angular Signals for local reactive state
2. **Feature State** - SignalStore (@ngrx/signals) for shared feature state
3. **Data Layer** - RxJS Observables in services

```typescript
// Example: Component with Signals
export class MyComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);
}

// Example: Feature Store
export const DashboardStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, service = inject(DashboardService)) => ({
    loadData: rxMethod<void>(...)
  }))
);
```

### 🔒 Authentication & Authorization
- Mock authentication with pre-configured users
- Session persistence (LocalStorage/SessionStorage)
- Auth guard for route protection
- Automatic redirect to signin when unauthenticated
- Password strength validation
- Custom form validators

### 🎨 Styling Strategy
- **Tailwind CSS** - Layout, spacing, colors, responsive utilities
- **SCSS** - Component-specific styles and animations
- **PrimeNG Theme** - Lara Light Blue with custom overrides
- **CSS Organization** - Global styles in `styles.scss`, feature styles in component SCSS

### 🔄 HTTP Interceptors
- **Error Interceptor** - Global error handling with SweetAlert2
- **Loading Interceptor** - Automatic loading state management

### 🛡️ Route Guards
- **Auth Guard** - Functional guard protecting authenticated routes

## 📱 Responsive Design

- Mobile-first approach with Tailwind breakpoints
- Collapsible sidebar on mobile devices
- Responsive grid layouts for dashboard widgets
- Touch-friendly interface elements
- Adaptive chart sizes

## 📖 Documentation

Comprehensive documentation is available in the `/doc` folder:

- **[project-overview.md](doc/project-overview.md)** - Architecture, features, and recent updates
- **[setup-guide.md](doc/setup-guide.md)** - Installation, configuration, and troubleshooting
- **[component-guide.md](doc/component-guide.md)** - All components with usage examples
- **[state-management.md](doc/state-management.md)** - Signals, SignalStore, and RxJS patterns
- **[project-rules.md](doc/project-rules.md)** - Coding standards and best practices
- **[CHANGELOG.md](doc/CHANGELOG.md)** - Detailed changelog and version history

Quick References:
- **[CREDENTIALS.md](CREDENTIALS.md)** - Test user credentials and session management

## 🧪 Testing

Run unit tests:
```bash
npm test
```

Run with coverage:
```bash
ng test --code-coverage
```

## 🏗️ Building for Production

Build the application:
```bash
npm run build
# or
ng build --configuration production
```

Build artifacts will be in `dist/` directory.

Serve production build locally:
```bash
npx serve -s dist/angular-dashboard
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:4200 | xargs kill
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Clear Angular Cache
```bash
rm -rf .angular
ng serve
```

See [setup-guide.md](doc/setup-guide.md) for more troubleshooting tips.

## 🚀 Recent Updates

### ✅ Authentication Module (Completed)
- Signin, Signup, and Reset Password pages
- Mock authentication with pre-configured users
- Session persistence with LocalStorage
- Custom validators (password strength, password match)

### ✅ Settings Redesign (Completed)
- Tile-based navigation replacing tabs
- Six settings sections with full implementations
- Route animations for smooth transitions
- Responsive mobile-friendly design

### ✅ Architecture Improvements (Completed)
- Layout component moved to shared folder
- Separate HTML files for all components
- CSS organization: feature styles in components, global in styles.scss

See [CHANGELOG.md](doc/CHANGELOG.md) for detailed update history.

## 🎯 Future Enhancements

- [ ] Real API integration
- [ ] Dark mode activation
- [ ] Email verification for signup
- [ ] Two-factor authentication
- [ ] User profile image upload
- [ ] Internationalization (i18n)
- [ ] Progressive Web App (PWA)
- [ ] Server-Side Rendering (SSR)
- [ ] Real-time updates with WebSockets

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🙏 Acknowledgments

Built with modern web technologies:
- [Angular](https://angular.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [PrimeNG](https://primeng.org/)
- [Chart.js](https://www.chartjs.org/)
- [@ngrx/signals](https://ngrx.io/guide/signals)

## 👥 Contributing

Contributions are welcome! Please read the coding standards in [project-rules.md](doc/project-rules.md) before submitting PRs.

## 📧 Support

For issues and questions:
1. Check the [troubleshooting section](doc/setup-guide.md#troubleshooting)
2. Review the [documentation](doc/)
3. Create an issue in the repository

---

**Built with ❤️ using Angular 20 and modern web technologies**

