# Project Rules and Coding Standards

## General Principles

### 1. Clean Code
- Write self-documenting code with clear names
- Keep functions small and focused (single responsibility)
- Avoid deep nesting (max 3 levels)
- Use early returns to reduce complexity
- Comment "why" not "what"

### 2. DRY (Don't Repeat Yourself)
- Extract reusable logic into shared components/services
- Use inheritance or composition when appropriate
- Create utility functions for common operations

### 3. SOLID Principles
- **S**ingle Responsibility: Each class/component has one reason to change
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Derived classes must be substitutable
- **I**nterface Segregation: Many specific interfaces over one general
- **D**ependency Inversion: Depend on abstractions, not concretions

## Angular-Specific Rules

### Component Guidelines

#### 1. Standalone Components Only
```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, /* other imports */],
  // ...
})
```

#### 2. Component Size
- Max 400 lines per component
- Extract complex logic to services
- Create child components for complex templates
- Use template files for templates > 10 lines

#### 3. Component Naming
- PascalCase: `UserProfileComponent`
- Descriptive: `DashboardOverviewComponent` not `Dashboard1Component`
- Suffix: Always end with `Component`

#### 4. Component Selectors
- Kebab-case: `app-user-profile`
- Prefix: Use app prefix (or feature prefix)
- Descriptive: Match component purpose

#### 5. Input/Output
```typescript
// Good
@Input() userName!: string;
@Output() userClicked = new EventEmitter<User>();

// Bad - no type safety
@Input() data: any;
@Output() event = new EventEmitter();
```

### State Management Rules

#### 1. Use Signals for Local State
```typescript
export class MyComponent {
  // Writable signal
  count = signal(0);
  
  // Computed signal
  doubleCount = computed(() => this.count() * 2);
  
  // Effect for side effects
  logEffect = effect(() => {
    console.log('Count:', this.count());
  });
}
```

#### 2. Use SignalStore for Feature State
```typescript
export const FeatureStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, service = inject(Service)) => ({
    loadData: rxMethod<void>(
      pipe(
        switchMap(() => service.getData()),
        tap((data) => patchState(store, { data }))
      )
    )
  }))
);
```

#### 3. Services Use RxJS
```typescript
@Injectable({ providedIn: 'root' })
export class DataService {
  getData(): Observable<Data> {
    return this.http.get<Data>('/api/data');
  }
}
```

### Service Guidelines

#### 1. Injectable Decorator
```typescript
@Injectable({
  providedIn: 'root' // Singleton, tree-shakeable
})
export class MyService {}
```

#### 2. Service Naming
- PascalCase: `UserService`
- Descriptive: Purpose-based naming
- Suffix: Always end with `Service`

#### 3. Service Organization
- One service per file
- Group related methods
- Keep services focused (single responsibility)

### Routing Rules

#### 1. Lazy Loading
```typescript
{
  path: 'feature',
  loadChildren: () => import('./features/feature/feature.routes')
    .then(m => m.FEATURE_ROUTES)
}
```

#### 2. Route Guards
```typescript
// Functional guards preferred
export const authGuard: CanActivateFn = (route, state) => {
  // ...
};
```

#### 3. Route Naming
- Lowercase: `dashboard/overview`
- Hyphen-separated: `user-profile`
- Descriptive: `reports/monthly-sales`

## TypeScript Rules

### 1. Strict Mode
Always enable strict mode in `tsconfig.json`:
```json
{
  "strict": true,
  "noImplicitOverride": true,
  "noPropertyAccessFromIndexSignature": true,
  "noImplicitReturns": true,
  "noFallthroughCasesInSwitch": true
}
```

### 2. Type Safety
```typescript
// Good - explicit types
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// Bad - implicit any
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

### 3. Interfaces vs Types
- Use `interface` for object shapes
- Use `type` for unions, intersections, primitives

```typescript
// Interface for objects
interface User {
  id: string;
  name: string;
}

// Type for unions
type Status = 'pending' | 'active' | 'inactive';
```

### 4. Enums vs Union Types
- Prefer union types over enums for better tree-shaking

```typescript
// Good
type Theme = 'light' | 'dark';

// Avoid (unless you need reverse mapping)
enum Theme {
  Light = 'light',
  Dark = 'dark'
}
```

## Styling Rules

### 1. Tailwind CSS First
Use Tailwind for:
- Layout (flex, grid)
- Spacing (margin, padding)
- Typography
- Colors
- Responsive breakpoints

```html
<div class="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <h2 class="text-xl font-bold text-gray-900">Title</h2>
</div>
```

### 2. SCSS for Complex Styles
Use SCSS for:
- Component-specific styles
- Complex animations
- Nested selectors (use sparingly)

```scss
.custom-component {
  &__header {
    // styles
  }
  
  &--active {
    // modifier styles
  }
}
```

### 3. CSS Class Naming
- BEM methodology for custom classes
- Descriptive names
- No abbreviations

```scss
// Good
.dashboard-card { }
.dashboard-card__title { }
.dashboard-card--highlighted { }

// Bad
.dc { }
.dc-t { }
```

### 4. Responsive Design
- Mobile-first approach
- Use Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <!-- Content -->
</div>
```

## File Organization

### 1. Folder Structure
```
feature/
├── pages/           # Feature pages
├── components/      # Feature-specific components
├── services/        # Feature services
└── feature.routes.ts
```

### 2. File Naming
- Kebab-case: `user-profile.component.ts`
- Descriptive: Purpose-based names
- Consistent suffixes:
  - `.component.ts`
  - `.service.ts`
  - `.guard.ts`
  - `.interceptor.ts`
  - `.model.ts`
  - `.pipe.ts`
  - `.directive.ts`

### 3. Index Files
Use `index.ts` for barrel exports:

```typescript
// models/index.ts
export * from './user.model';
export * from './product.model';
```

## Import Rules

### 1. Import Order
1. Angular imports
2. Third-party imports
3. Application imports (use path aliases)

```typescript
// Angular
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Third-party
import { Observable } from 'rxjs';

// App
import { UserService } from '@core/services/user.service';
import { User } from '@core/models';
```

### 2. Path Aliases
Use TypeScript path aliases:

```typescript
// Good
import { UserService } from '@core/services/user.service';
import { CardComponent } from '@shared/components/card/card.component';

// Bad
import { UserService } from '../../../core/services/user.service';
```

### 3. Avoid Barrel File Issues
Don't create circular dependencies with barrel exports.

## Error Handling

### 1. HTTP Errors
Handled globally by `httpErrorInterceptor`, but can be overridden:

```typescript
this.http.get('/api/data').pipe(
  catchError(error => {
    // Custom error handling
    return throwError(() => error);
  })
);
```

### 2. User-Friendly Messages
Always show user-friendly error messages:

```typescript
Swal.fire({
  icon: 'error',
  title: 'Oops...',
  text: 'Something went wrong. Please try again.'
});
```

### 3. Never Swallow Errors
```typescript
// Bad
try {
  // code
} catch (e) {
  // Silent fail - never do this
}

// Good
try {
  // code
} catch (e) {
  console.error('Error:', e);
  // Handle appropriately
}
```

## Performance Rules

### 1. Avoid Memory Leaks
```typescript
// Use takeUntilDestroyed for subscriptions
private destroy$ = signal(false);

ngOnInit() {
  this.service.getData()
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(data => {
      // handle data
    });
}
```

### 2. Use TrackBy with NgFor
```typescript
// Component
trackByFn(index: number, item: any): any {
  return item.id;
}

// Template
<div *ngFor="let item of items; trackBy: trackByFn">
```

### 3. Lazy Load Images
Use native lazy loading:
```html
<img src="image.jpg" loading="lazy" alt="Description" />
```

## Testing Rules

### 1. Test File Naming
- Same name as file being tested
- `.spec.ts` suffix
- `user.service.spec.ts`

### 2. Test Structure
```typescript
describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
  describe('getUser', () => {
    it('should return user data', () => {
      // test implementation
    });
  });
});
```

### 3. Test Coverage
- Aim for 80%+ coverage
- Focus on critical business logic
- Test edge cases

## Git Commit Rules

### 1. Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### 2. Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

### 3. Example
```
feat(dashboard): add analytics page with charts

- Implemented traffic overview chart
- Added user acquisition data visualization
- Created device statistics component

Closes #123
```

## Security Rules

### 1. Sanitize User Input
Always sanitize user-provided content:
```typescript
import { DomSanitizer } from '@angular/platform-browser';
```

### 2. Avoid innerHTML
Use Angular's safe binding instead:
```html
<!-- Bad -->
<div [innerHTML]="userContent"></div>

<!-- Good -->
<div>{{ userContent }}</div>
```

### 3. Environment Variables
Never commit sensitive data:
```typescript
// Use environment files
import { environment } from '@environments/environment';
```

## Documentation Rules

### 1. JSDoc Comments
Document complex functions:
```typescript
/**
 * Calculates the total price including tax
 * @param items - Array of cart items
 * @param taxRate - Tax rate as decimal (0.1 for 10%)
 * @returns Total price with tax applied
 */
calculateTotal(items: CartItem[], taxRate: number): number {
  // implementation
}
```

### 2. README Files
Each feature should have a README explaining:
- Purpose
- Usage
- Dependencies
- Examples

### 3. Inline Comments
Comment complex logic:
```typescript
// Calculate discount based on user tier
// Bronze: 5%, Silver: 10%, Gold: 15%
const discount = this.calculateDiscount(user.tier);
```

## Code Review Checklist

- [ ] Code follows style guide
- [ ] All tests pass
- [ ] No console.logs in production code
- [ ] Type safety maintained
- [ ] Proper error handling
- [ ] Performance considerations
- [ ] Accessibility standards met
- [ ] Documentation updated
- [ ] No breaking changes (or documented)

