# Component Guide

This guide provides detailed information about all shared components in the application, including usage examples and API documentation.

## Shared Components

### CardComponent

A simple container component with optional title and custom styling.

#### Usage

```typescript
import { CardComponent } from '@shared/components/card/card.component';

@Component({
  // ...
  imports: [CardComponent]
})
```

```html
<!-- Basic usage -->
<app-card title="Card Title">
  <p>Card content goes here</p>
</app-card>

<!-- Without title -->
<app-card>
  <p>Card content without title</p>
</app-card>

<!-- With custom class -->
<app-card title="Custom Card" customClass="bg-blue-50">
  <p>Card with custom background</p>
</app-card>
```

#### API

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| title | string | undefined | Optional card title |
| customClass | string | undefined | Additional CSS classes |

---

### StatCardComponent

Displays a statistic with value, label, trend indicator, and icon.

#### Usage

```typescript
import { StatCardComponent } from '@shared/components/stat-card/stat-card.component';

@Component({
  // ...
  imports: [StatCardComponent]
})
```

```html
<app-stat-card
  [value]="248500"
  label="Total Revenue"
  [trend]="12.5"
  trendDirection="up"
  icon="pi-dollar"
  color="#10b981"
></app-stat-card>
```

#### API

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| value | number | required | The numeric value to display |
| label | string | required | Label describing the statistic |
| trend | number | undefined | Percentage change (optional) |
| trendDirection | 'up' \| 'down' | undefined | Direction of trend |
| icon | string | required | PrimeIcons class name |
| color | string | required | Hex color for icon background |

#### Features

- Automatically formats values:
  - Revenue values prefixed with $
  - Rate values suffixed with %
  - Large numbers with commas
- Trend indicator with up/down arrow
- Colored icon circle
- Responsive design

---

### ChartWidgetComponent

A wrapper component for Chart.js charts with title and responsive container.

#### Usage

```typescript
import { ChartWidgetComponent } from '@shared/components/chart-widget/chart-widget.component';
import { ChartConfiguration } from 'chart.js';

@Component({
  // ...
  imports: [ChartWidgetComponent]
})
export class MyComponent {
  chartConfig: ChartConfiguration = {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: [{
        label: 'Revenue',
        data: [100, 200, 150],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  };
}
```

```html
<app-chart-widget
  title="Revenue Chart"
  [chartConfig]="chartConfig"
  height="400px"
></app-chart-widget>
```

#### API

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| title | string | undefined | Optional chart title |
| chartConfig | ChartConfiguration | required | Chart.js configuration object |
| height | string | '300px' | Chart container height |

#### Supported Chart Types

- Line
- Bar
- Pie
- Doughnut
- Radar
- PolarArea
- Bubble
- Scatter

#### Example Configurations

**Line Chart:**
```typescript
lineChartConfig: ChartConfiguration = {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3, 5, 2, 3],
      borderColor: '#3b82f6',
      tension: 0.4
    }]
  }
};
```

**Bar Chart:**
```typescript
barChartConfig: ChartConfiguration = {
  type: 'bar',
  data: {
    labels: ['Product A', 'Product B', 'Product C'],
    datasets: [{
      label: 'Sales',
      data: [300, 500, 200],
      backgroundColor: '#10b981'
    }]
  }
};
```

**Doughnut Chart:**
```typescript
doughnutChartConfig: ChartConfiguration = {
  type: 'doughnut',
  data: {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [55, 35, 10],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
    }]
  }
};
```

---

### ButtonComponent

A customizable button component with variants, sizes, and loading states.

#### Usage

```typescript
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  // ...
  imports: [ButtonComponent]
})
export class MyComponent {
  handleClick(event: Event) {
    console.log('Button clicked', event);
  }
}
```

```html
<!-- Primary button -->
<app-button variant="primary" (clicked)="handleClick($event)">
  Save
</app-button>

<!-- With icon -->
<app-button variant="success" icon="pi-check" (clicked)="handleClick($event)">
  Approve
</app-button>

<!-- Loading state -->
<app-button variant="primary" [loading]="isLoading" (clicked)="handleClick($event)">
  Submit
</app-button>

<!-- Disabled -->
<app-button variant="danger" [disabled]="true">
  Delete
</app-button>

<!-- Different sizes -->
<app-button size="sm">Small</app-button>
<app-button size="md">Medium</app-button>
<app-button size="lg">Large</app-button>
```

#### API

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| type | 'button' \| 'submit' \| 'reset' | 'button' | Button HTML type |
| variant | 'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' | 'primary' | Button style variant |
| size | 'sm' \| 'md' \| 'lg' | 'md' | Button size |
| disabled | boolean | false | Disable button |
| loading | boolean | false | Show loading spinner |
| icon | string | undefined | PrimeIcons class name |

| Output | Type | Description |
|--------|------|-------------|
| clicked | EventEmitter<Event> | Emitted when button is clicked |

#### Variants

- **Primary:** Blue background (default)
- **Secondary:** Gray background
- **Success:** Green background
- **Danger:** Red background
- **Warning:** Yellow background

---

### NavbarComponent

Top navigation bar with search, theme toggle, notifications, and user menu.

#### Usage

```typescript
import { NavbarComponent } from '@shared/components/navbar/navbar.component';

@Component({
  // ...
  imports: [NavbarComponent]
})
export class LayoutComponent {
  onToggleSidebar() {
    // Handle sidebar toggle
  }
}
```

```html
<app-navbar (toggleSidebar)="onToggleSidebar()"></app-navbar>
```

#### API

| Output | Type | Description |
|--------|------|-------------|
| toggleSidebar | EventEmitter<void> | Emitted when menu icon is clicked |

#### Features

- Responsive hamburger menu for mobile
- Search input (desktop only)
- Theme toggle button
- Notification bell with badge
- User profile display with avatar
- Auto-hides menu button on large screens

---

### SidebarComponent

Side navigation menu with routing support and mobile overlay.

#### Usage

```typescript
import { SidebarComponent } from '@shared/components/sidebar/sidebar.component';

@Component({
  // ...
  imports: [SidebarComponent]
})
export class LayoutComponent {
  sidebarOpen = signal(true);

  onCloseSidebar() {
    this.sidebarOpen.set(false);
  }
}
```

```html
<app-sidebar 
  [isOpen]="sidebarOpen()" 
  (closeSidebar)="onCloseSidebar()"
></app-sidebar>
```

#### API

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| isOpen | boolean | true | Controls sidebar visibility |

| Output | Type | Description |
|--------|------|-------------|
| closeSidebar | EventEmitter<void> | Emitted when overlay is clicked |

#### Features

- Fixed sidebar on desktop
- Sliding sidebar on mobile
- Dark theme
- Active route highlighting
- Badge support for menu items
- Smooth transitions
- Click overlay to close (mobile)

#### Customization

To customize menu items, edit `sidebar.component.ts`:

```typescript
menuItems: MenuItem[] = [
  { label: 'Dashboard', icon: 'pi-home', route: '/dashboard' },
  { label: 'Users', icon: 'pi-users', route: '/users', badge: 5 },
  { label: 'Settings', icon: 'pi-cog', route: '/settings' }
];
```

---

### NotFoundComponent

404 error page with navigation back to dashboard.

#### Usage

```typescript
// In routes
{
  path: '**',
  loadComponent: () => import('@shared/components/not-found/not-found.component')
    .then(m => m.NotFoundComponent)
}
```

#### Features

- Large 404 heading
- Descriptive error message
- Button to return to dashboard
- Centered layout
- Responsive design

---

## Shared Pipes

### FormatNumberPipe

Formats large numbers into readable shortened versions.

#### Usage

```typescript
import { FormatNumberPipe } from '@shared/pipes/format-number.pipe';

@Component({
  // ...
  imports: [FormatNumberPipe]
})
```

```html
{{ 1000 | formatNumber }}  <!-- 1.0K -->
{{ 1500000 | formatNumber }}  <!-- 1.5M -->
{{ 500 | formatNumber }}  <!-- 500 -->
```

#### Conversion Rules

- Values >= 1,000,000: Display as millions (M)
- Values >= 1,000: Display as thousands (K)
- Values < 1,000: Display as-is

---

### TimeAgoPipe

Converts timestamps to relative time strings.

#### Usage

```typescript
import { TimeAgoPipe } from '@shared/pipes/time-ago.pipe';

@Component({
  // ...
  imports: [TimeAgoPipe]
})
```

```html
{{ activity.timestamp | timeAgo }}  <!-- 2 hours ago -->
{{ user.lastLogin | timeAgo }}  <!-- 3 days ago -->
```

#### Output Examples

- Less than 1 minute: "just now"
- 1-59 seconds: "X seconds ago"
- 1-59 minutes: "X minutes ago"
- 1-23 hours: "X hours ago"
- 1-6 days: "X days ago"
- 1-4 weeks: "X weeks ago"
- 1-11 months: "X months ago"
- 1+ years: "X years ago"

---

## Shared Directives

### LoadingDirective

Conditionally renders content based on loading state.

#### Usage

```typescript
import { LoadingDirective } from '@shared/directives/loading.directive';

@Component({
  // ...
  imports: [LoadingDirective]
})
export class MyComponent {
  isLoading = signal(false);
}
```

```html
<div *appLoading="!isLoading()">
  <!-- This content is only shown when not loading -->
  <p>Data loaded successfully</p>
</div>
```

---

## Layout Components

### LayoutComponent

Main dashboard layout with navbar, sidebar, and content area. **Note:** This component is now located in the `shared` folder (`src/app/shared/components/layout/`).

#### Usage

```typescript
// In routes
{
  path: 'dashboard',
  component: LayoutComponent,
  children: [
    // child routes
  ]
}
```

#### Features

- Responsive layout
- Toggle sidebar functionality
- Router outlet for child routes
- Manages sidebar state with signals
- Scrollable content area with proper overflow handling

---

## Authentication Components

### SigninComponent

Login page with email/password authentication, remember me checkbox, and social login UI.

#### Location
`src/app/features/auth/pages/signin/`

#### Features

- Reactive form with validation
- Email and password fields (required)
- "Remember me" checkbox for session persistence
- Password visibility toggle
- Social login buttons (Google, Facebook, Twitter - UI only)
- "Forgot password?" link to reset page
- Link to signup page
- Form validation with error messages
- Mock authentication with pre-configured users

#### Usage

```typescript
// Accessed via route
{
  path: 'signin',
  loadComponent: () => import('./pages/signin/signin.component')
    .then(m => m.SigninComponent)
}
```

---

### SignupComponent

Registration page with password strength indicator and terms acceptance.

#### Location
`src/app/features/auth/pages/signup/`

#### Features

- Reactive form with validation
- Full name, email, password, and confirm password fields
- Password strength indicator (visual progress bar)
- Real-time password strength feedback
- Password match validation
- Terms and conditions checkbox (required)
- Social signup buttons (UI only)
- Link to signin page
- Form validation with detailed error messages
- Automatic account creation in LocalStorage

#### Password Strength Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- Optional special character for "Strong" rating

---

### ResetPasswordComponent

Password reset/recovery page.

#### Location
`src/app/features/auth/pages/reset-password/`

#### Features

- Email input with validation
- Mock email sending simulation
- Success message with redirect
- Link back to signin page
- Responsive design matching auth theme

---

## Settings Components

### SettingsComponent (Main)

Settings landing page with tile-based navigation to sub-settings.

#### Location
`src/app/features/dashboard/pages/settings/`

#### Features

- Six setting categories displayed as tiles
- Hover effects with gradient icons
- Responsive grid layout (1-3 columns)
- Route navigation to sub-settings
- Fade-in animation on page load
- No animations on tiles (static display)

#### Setting Categories

1. **Profile** - Personal information and account details
2. **Notifications** - Email, push, and alert preferences
3. **Appearance** - Theme, language, and display settings
4. **Security** - Password and 2FA management
5. **Account** - Billing, storage, and account preferences
6. **Privacy** - Data sharing and privacy controls

---

### ProfileSettingsComponent

Manage user profile information and avatar.

#### Location
`src/app/features/dashboard/pages/settings/profile-settings/`

#### Features

- Avatar upload (UI only)
- Profile form with validation
- Name, email, phone, bio fields
- Save and cancel buttons
- Slide-in animation
- Breadcrumb navigation back to settings

---

### NotificationsSettingsComponent

Control notification preferences.

#### Location
`src/app/features/dashboard/pages/settings/notifications-settings/`

#### Features

- Toggle switches for notification types
- Email, push, and SMS preferences
- Frequency controls
- Desktop notification settings
- Save and cancel buttons
- Real-time toggle feedback

---

### AppearanceSettingsComponent

Customize visual appearance and language.

#### Location
`src/app/features/dashboard/pages/settings/appearance-settings/`

#### Features

- Theme selector (Light/Dark/Auto)
- Language dropdown
- Font size selector
- Compact mode toggle
- Preview of current settings
- Save and cancel buttons

---

### SecuritySettingsComponent

Manage security settings and passwords.

#### Location
`src/app/features/dashboard/pages/settings/security-settings/`

#### Features

- Change password button
- Two-factor authentication toggle
- Active sessions display
- Security questions setup
- Account activity log
- Logout from all devices option

---

### AccountSettingsComponent

Account-level settings and preferences.

#### Location
`src/app/features/dashboard/pages/settings/account-settings/`

#### Features

- Account information display
- Member since date
- Storage usage with progress bar
- Account type indicator
- Email preferences toggles
- Auto-save preferences
- Data export option
- Account deletion option (danger zone)

---

### PrivacySettingsComponent

Privacy controls and data management.

#### Location
`src/app/features/dashboard/pages/settings/privacy-settings/`

#### Features

- Profile visibility controls
- Data collection preferences
- Activity status toggle
- Search engine indexing toggle
- Data download request
- Account deletion request
- Privacy policy information

---

## Best Practices

### Component Reusability

1. **Keep components small and focused**
   - Single responsibility
   - Easy to test
   - Reusable across features

2. **Use inputs for configuration**
   - Make components flexible
   - Avoid hardcoded values
   - Type-safe with TypeScript

3. **Use outputs for events**
   - Parent controls behavior
   - Loose coupling
   - Testable interactions

### Styling

1. **Use Tailwind classes in templates**
   - Consistent spacing
   - Responsive utilities
   - Easy to maintain

2. **Component-specific styles in SCSS**
   - Complex animations
   - Unique styling needs
   - Scoped to component

3. **Follow BEM for custom classes**
   - Clear naming
   - Predictable structure
   - Easy to understand

### Performance

1. **Use OnPush change detection** (automatic with signals)
   - Better performance
   - Predictable updates
   - Works with Signals

2. **Lazy load heavy components**
   - Faster initial load
   - Load on demand
   - Better user experience

3. **Use trackBy with ngFor**
   - Efficient list rendering
   - Minimize DOM updates
   - Better performance

### Accessibility

1. **Use semantic HTML**
   - Better screen reader support
   - Improved SEO
   - Clearer structure

2. **Add ARIA attributes**
   - Describe dynamic content
   - Announce changes
   - Improve navigation

3. **Ensure keyboard navigation**
   - Tab through interactive elements
   - Enter to activate
   - Escape to cancel

## Examples

### Complete Example: Dashboard Card with Chart

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartWidgetComponent } from '@shared/components/chart-widget/chart-widget.component';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-revenue-card',
  standalone: true,
  imports: [CommonModule, ChartWidgetComponent],
  template: `
    <app-chart-widget
      title="Revenue Overview"
      [chartConfig]="revenueChartConfig"
      height="400px"
    ></app-chart-widget>
  `
})
export class RevenueCardComponent implements OnInit {
  revenueChartConfig!: ChartConfiguration;

  ngOnInit() {
    this.revenueChartConfig = {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue',
          data: [18500, 22000, 19500, 24000, 26500, 23000],
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          }
        }
      }
    };
  }
}
```

### Complete Example: Stats Grid

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCardComponent } from '@shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-stats-grid',
  standalone: true,
  imports: [CommonModule, StatCardComponent],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <app-stat-card
        *ngFor="let stat of stats"
        [value]="stat.value"
        [label]="stat.label"
        [trend]="stat.trend"
        [trendDirection]="stat.trendDirection"
        [icon]="stat.icon"
        [color]="stat.color"
      ></app-stat-card>
    </div>
  `
})
export class StatsGridComponent implements OnInit {
  stats = [
    {
      value: 248500,
      label: 'Total Revenue',
      trend: 12.5,
      trendDirection: 'up' as const,
      icon: 'pi-dollar',
      color: '#10b981'
    },
    {
      value: 1842,
      label: 'Total Sales',
      trend: 8.3,
      trendDirection: 'up' as const,
      icon: 'pi-shopping-cart',
      color: '#3b82f6'
    },
    // ... more stats
  ];

  ngOnInit() {
    // Load stats from service
  }
}
```

