import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
}

interface StoredUser {
  user: User;
  token: string;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'auth_user';
  private readonly USERS_KEY = 'registered_users';
  
  private currentUserSignal = signal<User | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);

  // Mock users for testing (passwords are shown in comments)
  private readonly MOCK_USERS: Array<User & { password: string }> = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@dashboard.com',
      password: 'Admin123!',
      avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff',
      role: 'admin'
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'John123!',
      avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10b981&color=fff',
      role: 'user'
    },
    {
      id: '3',
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'Jane123!',
      avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=f59e0b&color=fff',
      role: 'user'
    },
    {
      id: '4',
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'Demo123!',
      avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=8b5cf6&color=fff',
      role: 'admin'
    }
  ];

  constructor() {
    this.initializeMockUsers();
    this.loadUserFromStorage();
  }

  /**
   * Initialize mock users in localStorage if not already present
   */
  private initializeMockUsers(): void {
    const existingUsers = this.getRegisteredUsers();
    
    // If no users exist, populate with mock users
    if (existingUsers.length === 0) {
      const users = this.MOCK_USERS.map(({ password, ...user }) => user);
      this.saveRegisteredUsers(users);
      console.log('Mock users initialized. Available credentials:', this.MOCK_USERS.map(u => ({
        email: u.email,
        password: u.password
      })));
    }
  }

  get currentUser() {
    return this.currentUserSignal.asReadonly();
  }

  get isAuthenticated() {
    return this.isAuthenticatedSignal.asReadonly();
  }

  /**
   * Load user from localStorage on service initialization
   */
  private loadUserFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const data: StoredUser = JSON.parse(stored);
        // Check if session is still valid (e.g., within 24 hours)
        const isValid = Date.now() - data.timestamp < 24 * 60 * 60 * 1000;
        
        if (isValid && data.user) {
          this.currentUserSignal.set(data.user);
          this.isAuthenticatedSignal.set(true);
        } else {
          // Clear expired session
          localStorage.removeItem(this.STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  /**
   * Save user to localStorage
   */
  private saveUserToStorage(user: User, rememberMe: boolean): void {
    if (rememberMe) {
      const data: StoredUser = {
        user,
        token: this.generateMockToken(),
        timestamp: Date.now()
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } else {
      // Use sessionStorage for temporary session
      const data: StoredUser = {
        user,
        token: this.generateMockToken(),
        timestamp: Date.now()
      };
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }
  }

  /**
   * Generate a mock authentication token
   */
  private generateMockToken(): string {
    return 'mock_token_' + Math.random().toString(36).substring(2, 15);
  }

  /**
   * Get registered users from localStorage
   */
  private getRegisteredUsers(): User[] {
    try {
      const stored = localStorage.getItem(this.USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading registered users:', error);
      return [];
    }
  }

  /**
   * Save registered users to localStorage
   */
  private saveRegisteredUsers(users: User[]): void {
    try {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving registered users:', error);
    }
  }

  /**
   * Check if email already exists
   */
  checkEmailExists(email: string): boolean {
    const users = this.getRegisteredUsers();
    return users.some(user => user.email.toLowerCase() === email.toLowerCase());
  }

  /**
   * Login user
   */
  login(email: string, password: string, rememberMe: boolean = false): AuthResponse {
    // Check against mock users first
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

    // Check against registered users (from signup)
    const users = this.getRegisteredUsers();
    const registeredUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (registeredUser) {
      // For registered users, accept any non-empty password (since we don't store hashed passwords in this mock)
      if (password) {
        this.currentUserSignal.set(registeredUser);
        this.isAuthenticatedSignal.set(true);
        this.saveUserToStorage(registeredUser, rememberMe);
        
        return {
          success: true,
          message: 'Login successful',
          user: registeredUser
        };
      }
    }

    return {
      success: false,
      message: 'Invalid email or password'
    };
  }

  /**
   * Sign up new user
   */
  signup(name: string, email: string, password: string): AuthResponse {
    // Check if email already exists
    if (this.checkEmailExists(email)) {
      return {
        success: false,
        message: 'An account with this email already exists'
      };
    }

    // Validate inputs
    if (!name || name.trim().length < 2) {
      return {
        success: false,
        message: 'Name must be at least 2 characters'
      };
    }

    if (!email || !email.includes('@')) {
      return {
        success: false,
        message: 'Please enter a valid email address'
      };
    }

    if (!password || password.length < 8) {
      return {
        success: false,
        message: 'Password must be at least 8 characters'
      };
    }

    // Create new user
    const newUser: User = {
      id: 'user_' + Date.now(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3b82f6&color=fff`,
      role: 'user'
    };

    // Save to registered users
    const users = this.getRegisteredUsers();
    users.push(newUser);
    this.saveRegisteredUsers(users);

    return {
      success: true,
      message: 'Account created successfully',
      user: newUser
    };
  }

  /**
   * Reset password (send reset email)
   */
  resetPassword(email: string): AuthResponse {
    // Check if user exists
    if (this.checkEmailExists(email)) {
      // In a real app, this would send an email
      return {
        success: true,
        message: 'Password reset instructions have been sent to your email'
      };
    }

    return {
      success: false,
      message: 'No account found with this email address'
    };
  }

  /**
   * Logout user
   */
  logout(): void {
    this.isAuthenticatedSignal.set(false);
    this.currentUserSignal.set(null);
    localStorage.removeItem(this.STORAGE_KEY);
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Clear all auth data (for testing purposes)
   */
  clearAllData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.USERS_KEY);
    sessionStorage.removeItem(this.STORAGE_KEY);
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
  }
}

