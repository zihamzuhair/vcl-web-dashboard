# State Management Guide

This guide explains the state management patterns used in the application, including Angular Signals, SignalStore, and RxJS integration.

## Overview

The application uses a multi-layered state management approach:

1. **Local Component State** - Angular Signals
2. **Feature State** - SignalStore (@ngrx/signals)
3. **Data Layer** - RxJS Observables in services

## Angular Signals

### What are Signals?

Signals are Angular's new reactive primitives that provide fine-grained reactivity with:
- Automatic dependency tracking
- Efficient change detection
- Simple API
- Excellent TypeScript support

### Signal Types

#### 1. Writable Signals

Mutable state that can be updated.

```typescript
import { signal } from '@angular/core';

export class CounterComponent {
  // Create a writable signal
  count = signal(0);

  increment() {
    // Update with new value
    this.count.set(this.count() + 1);
    
    // Or use update function
    this.count.update(value => value + 1);
  }

  reset() {
    this.count.set(0);
  }
}
```

**Template Usage:**
```html
<p>Count: {{ count() }}</p>
<button (click)="increment()">Increment</button>
<button (click)="reset()">Reset</button>
```

#### 2. Computed Signals

Derived state that automatically updates when dependencies change.

```typescript
import { signal, computed } from '@angular/core';

export class ShoppingCartComponent {
  items = signal<CartItem[]>([]);
  taxRate = signal(0.1);

  // Computed signals automatically track dependencies
  subtotal = computed(() => {
    return this.items().reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  tax = computed(() => {
    return this.subtotal() * this.taxRate();
  });

  total = computed(() => {
    return this.subtotal() + this.tax();
  });
}
```

**Template Usage:**
```html
<div>
  <p>Subtotal: {{ subtotal() | currency }}</p>
  <p>Tax: {{ tax() | currency }}</p>
  <p>Total: {{ total() | currency }}</p>
</div>
```

#### 3. Readonly Signals

Expose read-only access to signals.

```typescript
import { signal } from '@angular/core';

export class AuthService {
  private userSignal = signal<User | null>(null);
  
  // Expose as readonly
  get user() {
    return this.userSignal.asReadonly();
  }

  setUser(user: User) {
    this.userSignal.set(user);
  }
}
```

#### 4. Effects

Side effects that run when signals change.

```typescript
import { signal, effect } from '@angular/core';

export class ThemeComponent {
  theme = signal<'light' | 'dark'>('light');

  constructor() {
    // Effect runs when theme changes
    effect(() => {
      const currentTheme = this.theme();
      document.body.classList.toggle('dark', currentTheme === 'dark');
      localStorage.setItem('theme', currentTheme);
    });
  }
}
```

### Signal Best Practices

1. **Use signals for component state**
   ```typescript
   // Good
   isLoading = signal(false);
   
   // Avoid
   isLoading = false; // No reactivity
   ```

2. **Prefer computed over manual calculations**
   ```typescript
   // Good
   fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
   
   // Avoid
   getFullName() {
     return `${this.firstName()} ${this.lastName()}`;
   }
   ```

3. **Use readonly signals for public API**
   ```typescript
   // Good
   private _user = signal<User | null>(null);
   user = this._user.asReadonly();
   
   // Avoid exposing writable signal directly
   ```

4. **Keep effects simple**
   ```typescript
   // Good - simple side effect
   effect(() => {
     console.log('User:', this.user());
   });
   
   // Avoid - complex logic in effects
   effect(() => {
     // Too much logic here
   });
   ```

---

## SignalStore

### What is SignalStore?

SignalStore from @ngrx/signals provides centralized state management using signals. It's perfect for feature-level state that needs to be shared across components.

### Basic Setup

```typescript
import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';

interface CounterState {
  count: number;
}

export const CounterStore = signalStore(
  { providedIn: 'root' },
  withState<CounterState>({ count: 0 }),
  withMethods((store) => ({
    increment() {
      patchState(store, { count: store.count() + 1 });
    },
    decrement() {
      patchState(store, { count: store.count() - 1 });
    },
    reset() {
      patchState(store, { count: 0 });
    }
  }))
);
```

### Using SignalStore in Components

```typescript
import { Component, inject } from '@angular/core';
import { CounterStore } from './counter.store';

@Component({
  selector: 'app-counter',
  template: `
    <div>
      <p>Count: {{ store.count() }}</p>
      <button (click)="store.increment()">+</button>
      <button (click)="store.decrement()">-</button>
      <button (click)="store.reset()">Reset</button>
    </div>
  `
})
export class CounterComponent {
  store = inject(CounterStore);
}
```

### Dashboard Store Example

The application's main dashboard store:

```typescript
import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';

interface DashboardState {
  stats: any;
  revenueChart: any;
  salesByCategory: any;
  recentActivities: any[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  revenueChart: null,
  salesByCategory: null,
  recentActivities: [],
  loading: false,
  error: null
};

export const DashboardStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, dashboardService = inject(DashboardService)) => ({
    loadDashboardStats: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() => dashboardService.getDashboardStats()),
        tap((data) => {
          patchState(store, {
            stats: data,
            revenueChart: data.revenueChart,
            salesByCategory: data.salesByCategory,
            recentActivities: data.recentActivities,
            loading: false
          });
        })
      )
    )
  }))
);
```

### Using Dashboard Store

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { DashboardStore } from './dashboard.store';

@Component({
  selector: 'app-overview',
  template: `
    <div *ngIf="store.loading()">Loading...</div>
    <div *ngIf="store.error()">{{ store.error() }}</div>
    <div *ngIf="store.stats()">
      <!-- Display stats -->
    </div>
  `
})
export class OverviewComponent implements OnInit {
  store = inject(DashboardStore);

  ngOnInit() {
    // Trigger data load
    this.store.loadDashboardStats();
  }
}
```

### SignalStore Features

#### 1. State Access

```typescript
// Direct signal access
const count = store.count();
const user = store.user();

// In template
{{ store.count() }}
{{ store.user()?.name }}
```

#### 2. State Updates

```typescript
// Update single property
patchState(store, { count: 10 });

// Update multiple properties
patchState(store, { 
  count: 10, 
  name: 'John' 
});

// Update based on current state
patchState(store, (state) => ({
  count: state.count + 1
}));
```

#### 3. Computed Store Values

```typescript
export const CartStore = signalStore(
  { providedIn: 'root' },
  withState({ items: [] as CartItem[] }),
  withComputed((store) => ({
    total: computed(() => {
      return store.items().reduce((sum, item) => sum + item.price, 0);
    }),
    itemCount: computed(() => store.items().length)
  }))
);
```

#### 4. RxJS Integration

```typescript
import { rxMethod } from '@ngrx/signals/rxjs-interop';

withMethods((store, service = inject(Service)) => ({
  loadData: rxMethod<number>(
    pipe(
      tap(() => patchState(store, { loading: true })),
      switchMap((id) => service.getData(id)),
      tap({
        next: (data) => patchState(store, { data, loading: false }),
        error: (error) => patchState(store, { error: error.message, loading: false })
      })
    )
  )
}))
```

---

## RxJS in Services

### Service Layer Pattern

Services use RxJS Observables for data fetching and manipulation. This is then converted to signals in the store or component.

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>('/data/dashboard-stats.json');
  }

  getRevenueChart(): Observable<ChartData> {
    return this.getDashboardStats().pipe(
      map(data => data.revenueChart)
    );
  }

  getRecentActivities(): Observable<Activity[]> {
    return this.getDashboardStats().pipe(
      map(data => data.recentActivities),
      map(activities => activities.slice(0, 5)) // Get top 5
    );
  }
}
```

### Converting Observables to Signals

#### Method 1: Using rxMethod in Store

```typescript
loadData: rxMethod<void>(
  pipe(
    switchMap(() => service.getData()),
    tap((data) => patchState(store, { data }))
  )
)
```

#### Method 2: Using toSignal in Component

```typescript
import { toSignal } from '@angular/core/rxjs-interop';

export class MyComponent {
  private service = inject(MyService);
  
  // Convert Observable to Signal
  data = toSignal(this.service.getData(), { 
    initialValue: [] 
  });
}
```

#### Method 3: Manual Subscription

```typescript
export class MyComponent implements OnInit {
  data = signal<Data[]>([]);
  
  ngOnInit() {
    this.service.getData()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        this.data.set(data);
      });
  }
}
```

---

## State Management Patterns

### Pattern 1: Local Component State

Use signals for state that's only needed in one component.

```typescript
export class SearchComponent {
  searchTerm = signal('');
  results = signal<SearchResult[]>([]);
  isLoading = signal(false);

  search() {
    this.isLoading.set(true);
    this.searchService.search(this.searchTerm())
      .subscribe(results => {
        this.results.set(results);
        this.isLoading.set(false);
      });
  }
}
```

### Pattern 2: Feature State with Store

Use SignalStore for state shared across multiple components in a feature.

```typescript
// Store definition
export const ProductStore = signalStore(
  { providedIn: 'root' },
  withState({
    products: [] as Product[],
    selectedProduct: null as Product | null,
    loading: false
  }),
  withMethods((store, service = inject(ProductService)) => ({
    loadProducts: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap(() => service.getProducts()),
        tap((products) => patchState(store, { products, loading: false }))
      )
    ),
    selectProduct(product: Product) {
      patchState(store, { selectedProduct: product });
    }
  }))
);

// Usage in multiple components
export class ProductListComponent {
  store = inject(ProductStore);
}

export class ProductDetailComponent {
  store = inject(ProductStore);
}
```

### Pattern 3: Global Application State

Use services with signals for truly global state.

**Example: Auth Service Implementation**

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'auth_user';
  private readonly USERS_KEY = 'registered_users';

  private currentUserSignal = signal<User | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);

  // Public readonly accessors
  currentUser = this.currentUserSignal.asReadonly();
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  // Mock users for testing
  private readonly MOCK_USERS: Array<User & { password: string }> = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@dashboard.com',
      password: 'Admin123!',
      avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff',
      role: 'admin'
    },
    // ... more users
  ];

  constructor() {
    this.initializeMockUsers();
    this.loadUserFromStorage();
  }

  /**
   * Login with email and password
   */
  login(email: string, password: string, rememberMe: boolean = false): AuthResponse {
    const mockUser = this.MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (mockUser && mockUser.password === password) {
      const { password: _, ...userWithoutPassword } = mockUser;
      this.currentUserSignal.set(userWithoutPassword);
      this.isAuthenticatedSignal.set(true);
      this.saveUserToStorage(userWithoutPassword, rememberMe);

      return {
        success: true,
        message: 'Login successful',
        user: userWithoutPassword
      };
    }

    return {
      success: false,
      message: 'Invalid email or password'
    };
  }

  /**
   * Logout and clear session
   */
  logout(): void {
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
    this.clearStorage();
  }

  /**
   * Save user to storage based on remember me preference
   */
  private saveUserToStorage(user: User, rememberMe: boolean): void {
    const data: StoredUser = {
      user,
      token: this.generateMockToken(),
      timestamp: Date.now()
    };

    if (rememberMe) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } else {
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }
  }

  /**
   * Load user from storage on app init
   */
  private loadUserFromStorage(): void {
    const localData = localStorage.getItem(this.STORAGE_KEY);
    const sessionData = sessionStorage.getItem(this.STORAGE_KEY);
    const data = localData || sessionData;

    if (data) {
      try {
        const stored: StoredUser = JSON.parse(data);
        
        // Check if session is still valid (24 hours)
        const isValid = (Date.now() - stored.timestamp) < 24 * 60 * 60 * 1000;
        
        if (isValid) {
          this.currentUserSignal.set(stored.user);
          this.isAuthenticatedSignal.set(true);
        } else {
          this.clearStorage();
        }
      } catch (e) {
        this.clearStorage();
      }
    }
  }

  /**
   * Clear all storage
   */
  private clearStorage(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    sessionStorage.removeItem(this.STORAGE_KEY);
  }
}
```

**Key Features:**
- Signals for reactive authentication state
- Readonly public accessors prevent external modifications
- LocalStorage/SessionStorage for session persistence
- Session expiration handling
- Mock user data for development/testing
- Clean separation of concerns

---

## Advanced Patterns

### Pattern: Loading States

```typescript
interface LoadingState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const DataStore = signalStore(
  { providedIn: 'root' },
  withState<LoadingState<Data>>({
    data: null,
    loading: false,
    error: null
  }),
  withMethods((store, service = inject(DataService)) => ({
    loadData: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() => service.getData()),
        tap({
          next: (data) => patchState(store, { data, loading: false }),
          error: (error) => patchState(store, { 
            error: error.message, 
            loading: false 
          })
        })
      )
    )
  }))
);
```

### Pattern: Optimistic Updates

```typescript
updateItem: rxMethod<Item>(
  pipe(
    tap((item) => {
      // Optimistically update UI
      const items = store.items();
      const index = items.findIndex(i => i.id === item.id);
      items[index] = item;
      patchState(store, { items: [...items] });
    }),
    switchMap((item) => service.updateItem(item)),
    tap({
      error: () => {
        // Revert on error
        this.loadItems();
      }
    })
  )
)
```

### Pattern: Polling

```typescript
startPolling: rxMethod<number>(
  pipe(
    switchMap((interval) => 
      timer(0, interval).pipe(
        switchMap(() => service.getData()),
        tap((data) => patchState(store, { data }))
      )
    )
  )
)

// Usage
store.startPolling(5000); // Poll every 5 seconds
```

---

## Best Practices

### 1. Choose the Right Tool

- **Signals**: Local component state
- **SignalStore**: Feature-level shared state
- **Services**: Global application state, data fetching

### 2. Keep State Minimal

Only store what you need:
```typescript
// Good
interface UserState {
  id: string;
  name: string;
}

// Bad - storing too much
interface UserState {
  id: string;
  name: string;
  fullProfile: ComplexObject;
  preferences: AnotherComplexObject;
  // ... too much state
}
```

### 3. Derive State When Possible

Use computed signals instead of storing derived data:
```typescript
// Good
items = signal<Item[]>([]);
total = computed(() => this.items().reduce((sum, i) => sum + i.price, 0));

// Bad - storing derived state
items = signal<Item[]>([]);
total = signal(0); // Needs manual updates
```

### 4. Handle Loading and Error States

Always include loading and error handling:
```typescript
interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
```

### 5. Use Readonly Signals for Public API

Prevent external modifications:
```typescript
private _count = signal(0);
count = this._count.asReadonly();
```

### 6. Unsubscribe from Observables

Use `takeUntilDestroyed` or rxMethod:
```typescript
// Good
this.service.getData()
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe();

// Or use rxMethod in store
```

---

## Testing

### Testing Components with Signals

```typescript
describe('CounterComponent', () => {
  it('should increment count', () => {
    const component = new CounterComponent();
    expect(component.count()).toBe(0);
    
    component.increment();
    expect(component.count()).toBe(1);
  });
});
```

### Testing SignalStore

```typescript
describe('DashboardStore', () => {
  let store: InstanceType<typeof DashboardStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DashboardStore]
    });
    store = TestBed.inject(DashboardStore);
  });

  it('should load dashboard stats', (done) => {
    store.loadDashboardStats();
    
    effect(() => {
      if (!store.loading() && store.stats()) {
        expect(store.stats()).toBeTruthy();
        done();
      }
    });
  });
});
```

---

## Migration Guide

### From Traditional RxJS to Signals

**Before:**
```typescript
export class MyComponent implements OnInit, OnDestroy {
  data$ = new BehaviorSubject<Data[]>([]);
  loading$ = new BehaviorSubject<boolean>(false);
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.service.getData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => this.data$.next(data));
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

**After:**
```typescript
export class MyComponent implements OnInit {
  data = signal<Data[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.loading.set(true);
    this.service.getData()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        this.data.set(data);
        this.loading.set(false);
      });
  }
}
```

This state management approach provides:
- Better performance with fine-grained reactivity
- Simpler mental model
- Less boilerplate
- Excellent TypeScript support
- Easy testing

