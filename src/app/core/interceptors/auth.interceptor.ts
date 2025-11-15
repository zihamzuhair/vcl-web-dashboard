import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { SKIP_AUTH_INTERCEPTOR } from './auth-interceptor.context';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_AUTH_INTERCEPTOR)) {
    return next(req);
  }

  const authService = inject(AuthService);
  const authRequest = authService.attachToken(req);

  return next(authRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && authService.canAttemptRefresh()) {
        return authService.refreshTokens().pipe(
          switchMap(() => {
            const retried = authService.attachToken(req);
            return next(retried);
          }),
          catchError(refreshError => {
            authService.forceLogout();
            return throwError(() => refreshError);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
