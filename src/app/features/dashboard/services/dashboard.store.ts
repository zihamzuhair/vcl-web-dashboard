import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { Activity, DashboardStats, StatCard } from '@core/models';

interface DashboardState {
  stats: DashboardStats | null;
  cards: StatCard[];
  recentActivities: Activity[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  cards: [],
  recentActivities: [],
  loading: false,
  error: null
};

export const DashboardStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, dashboardService = inject(DashboardService)) => {
    const handleError = (error: unknown) => {
      patchState(store, { error: extractErrorMessage(error), loading: false });
      return of(null);
    };

    return {
      loadDashboardStats: rxMethod<void>(
        pipe(
          tap(() => patchState(store, { loading: true, error: null })),
          switchMap(() =>
            dashboardService.getDashboardStats().pipe(
              tap((data) => {
                if (!data) {
                  return;
                }

                patchState(store, {
                  stats: data,
                  cards: data.cards ?? [],
                  recentActivities: data.recentActivities,
                  loading: false
                });
              }),
              catchError(handleError)
            )
          )
        )
      )
    };
  })
);

function extractErrorMessage(error: unknown): string {
  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  const httpError = error as { error?: { message?: string } };
  return httpError?.error?.message ?? 'Unable to load dashboard data.';
}

