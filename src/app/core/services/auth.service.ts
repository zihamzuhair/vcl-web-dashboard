import { Injectable, Signal, inject, signal } from '@angular/core';
import { HttpClient, HttpContext, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, map, of, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { User } from '@core/models/user.model';
import { AuthResult, TokenPair } from '@core/models/auth.model';
import { withSkipAuthContext } from '../interceptors/auth-interceptor.context';
import { AuthStorageService, StoredAuthState } from './auth-storage.service';

interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  correlationId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiBase = environment.apiUrl.replace(/\/$/, '');
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storage = inject(AuthStorageService);

  private currentUserSignal = signal<User | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);

  private tokens: TokenPair | null = null;
  private rememberMe = false;
  private refreshRequest$?: Observable<TokenPair>;

  constructor() {
    this.restoreFromStorage();
  }

  get currentUser(): Signal<User | null> {
    return this.currentUserSignal.asReadonly();
  }

  get isAuthenticated(): Signal<boolean> {
    return this.isAuthenticatedSignal.asReadonly();
  }

  login(email: string, password: string, rememberMe: boolean): Observable<User> {
    const payload = {
      emailOrUsername: email.trim().toLowerCase(),
      password: password.trim()
    };

    return this.http
      .post<ApiResponse<AuthResult>>(`${this.apiBase}/auth/login`, payload, { context: this.withSkipAuth() })
      .pipe(
        map(response => this.unwrapResponse(response, 'Unable to login.')),
        tap(result => this.handleAuthSuccess(result, rememberMe)),
        map(() => this.currentUserSignal() as User)
      );
  }

  signup(name: string, email: string, password: string): Observable<User> {
    const normalizedEmail = email.trim().toLowerCase();
    const payload = this.buildRegisterPayload(name, normalizedEmail, password);

    return this.http
      .post<ApiResponse<AuthResult>>(`${this.apiBase}/auth/register`, payload, { context: this.withSkipAuth() })
      .pipe(
        map(response => this.unwrapResponse(response, 'Unable to create account.')),
        tap(result => this.handleAuthSuccess(result, true)),
        map(() => this.currentUserSignal() as User)
      );
  }

  logout(revokeAll = false): Observable<void> {
    if (!this.tokens) {
      this.clearAuthState(true);
      return of(void 0);
    }

    return this.http
      .post<ApiResponse<void>>(`${this.apiBase}/auth/logout`, { revokeAll })
      .pipe(
        catchError(error => {
          console.error('Logout failed', error);
          return of<ApiResponse<void>>({ success: false, message: 'Logout failed' });
        }),
        tap(() => this.clearAuthState(true)),
        map(() => void 0)
      );
  }

  requestPasswordReset(email: string): Observable<string> {
    const payload = {
      emailOrUsername: email.trim().toLowerCase()
    };

    return this.http
      .post<ApiResponse<void>>(`${this.apiBase}/admin/users/forgot-password`, payload, { context: this.withSkipAuth() })
      .pipe(
        map(response => response.message ?? 'If the email exists, a password reset link has been sent.'),
        catchError(error => throwError(() => error))
      );
  }

  getAccessToken(): string | null {
    return this.tokens?.accessToken ?? null;
  }

  canAttemptRefresh(): boolean {
    return !!this.tokens?.refreshToken;
  }

  refreshTokens(): Observable<TokenPair> {
    if (!this.tokens?.refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    if (!this.refreshRequest$) {
      const payload = { refreshToken: this.tokens.refreshToken };
      this.refreshRequest$ = this.http
        .post<ApiResponse<TokenPair>>(`${this.apiBase}/auth/refresh`, payload, { context: this.withSkipAuth() })
        .pipe(
          map(response => this.unwrapResponse(response, 'Unable to refresh session.')),
          tap(tokens => this.updateTokens(tokens)),
          finalize(() => (this.refreshRequest$ = undefined)),
          shareReplay(1)
        );
    }

    return this.refreshRequest$;
  }

  attachToken<T>(req: HttpRequest<T>): HttpRequest<T> {
    if (!this.shouldAttachToken(req.url)) {
      return req;
    }

    const accessToken = this.getAccessToken();
    if (!accessToken) {
      return req;
    }

    return req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`
      }
    });
  }

  forceLogout(redirectToSignin = true): void {
    this.clearAuthState(false);
    if (redirectToSignin) {
      this.router.navigate(['/auth/signin']).catch(() => {});
    }
  }

  private handleAuthSuccess(result: AuthResult, remember: boolean): void {
    const user: User = {
      id: result.userId.toString(),
      email: result.email,
      name: result.username || result.email,
      username: result.username,
      avatar: this.buildAvatarUrl(result.username ?? result.email),
      role: 'user'
    };

    this.tokens = result.tokens;
    this.rememberMe = remember;
    this.currentUserSignal.set(user);
    this.isAuthenticatedSignal.set(true);
    this.persistAuthState(user, result.tokens, remember);
  }

  private updateTokens(tokens: TokenPair): void {
    const user = this.currentUserSignal();
    if (!user) {
      return;
    }

    this.tokens = tokens;
    this.persistAuthState(user, tokens, this.rememberMe);
  }

  private persistAuthState(user: User, tokens: TokenPair, remember: boolean): void {
    const payload: StoredAuthState = {
      user,
      tokens,
      remember,
      storedAt: Date.now()
    };
    this.storage.save(payload);
  }

  private restoreFromStorage(): void {
    const state = this.storage.load();
    if (!state) {
      return;
    }

    this.tokens = state.tokens;
    this.rememberMe = state.remember;
    this.currentUserSignal.set(state.user);
    this.isAuthenticatedSignal.set(true);
  }

  private clearAuthState(redirect: boolean): void {
    this.tokens = null;
    this.rememberMe = false;
    this.refreshRequest$ = undefined;
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
    this.storage.clear();

    if (redirect) {
      this.router.navigate(['/auth/signin']).catch(() => {});
    }
  }

  private shouldAttachToken(url: string): boolean {
    if (!this.isAuthenticatedSignal()) {
      return false;
    }

    const normalizedUrl = this.normalizeUrl(url);
    if (normalizedUrl.startsWith(this.apiBase)) {
      return true;
    }

    const absoluteBase = this.buildAbsoluteApiBase();
    return absoluteBase ? normalizedUrl.startsWith(absoluteBase) : false;
  }

  private normalizeUrl(url: string): string {
    if (url.startsWith('http')) {
      return url;
    }

    if (this.apiBase.startsWith('http')) {
      const origin = this.getWindowOrigin();
      return origin ? `${origin}${url}` : url;
    }

    return url;
  }

  private buildAbsoluteApiBase(): string | null {
    if (this.apiBase.startsWith('http')) {
      return this.apiBase;
    }

    const origin = this.getWindowOrigin();
    return origin ? `${origin}${this.apiBase}` : null;
  }

  private getWindowOrigin(): string | null {
    return typeof window === 'undefined' ? null : window.location.origin;
  }

  private unwrapResponse<T>(response: ApiResponse<T>, fallbackMessage: string): T {
    if (response.success && response.data) {
      return response.data;
    }

    const message = response.message ?? fallbackMessage;
    throw new Error(message);
  }

  private withSkipAuth(): HttpContext {
    return withSkipAuthContext();
  }

  private buildRegisterPayload(name: string, email: string, password: string) {
    const trimmedName = name.trim();
    const [firstName, ...rest] = trimmedName.split(' ');
    const lastName = rest.join(' ').trim() || null;
    const username = trimmedName
      ? trimmedName.toLowerCase().replace(/\s+/g, '.') + Date.now().toString().slice(-4)
      : email.split('@')[0];

    return {
      email,
      username,
      password: password.trim(),
      firstName: firstName || email.split('@')[0],
      lastName,
      phoneNumber: null
    };
  }

  private buildAvatarUrl(value: string): string {
    const safeValue = encodeURIComponent(value || 'User');
    return `https://ui-avatars.com/api/?name=${safeValue}&background=3b82f6&color=fff`;
  }
}
