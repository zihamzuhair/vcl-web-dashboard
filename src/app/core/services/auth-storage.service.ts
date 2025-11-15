import { Injectable } from '@angular/core';
import { User } from '@core/models/user.model';
import { TokenPair } from '@core/models/auth.model';
import { environment } from '@env/environment';

export interface StoredAuthState {
  user: User;
  tokens: TokenPair;
  remember: boolean;
  storedAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthStorageService {
  private readonly storageKey = environment.tokenStorageKey ?? 'vcl_auth_state';

  load(): StoredAuthState | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const serialized =
      localStorage.getItem(this.storageKey) ??
      sessionStorage.getItem(this.storageKey);

    if (!serialized) {
      return null;
    }

    try {
      return JSON.parse(serialized) as StoredAuthState;
    } catch {
      this.clear();
      return null;
    }
  }

  save(state: StoredAuthState): void {
    const serialized = JSON.stringify(state);

    if (state.remember) {
      localStorage.setItem(this.storageKey, serialized);
      sessionStorage.removeItem(this.storageKey);
    } else {
      sessionStorage.setItem(this.storageKey, serialized);
      localStorage.removeItem(this.storageKey);
    }
  }

  clear(): void {
    localStorage.removeItem(this.storageKey);
    sessionStorage.removeItem(this.storageKey);
  }
}
