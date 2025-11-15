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
  analyticsData: any;
  reports: any[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  revenueChart: null,
  salesByCategory: null,
  recentActivities: [],
  analyticsData: null,
  reports: [],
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
        tap((data: any) => {
          patchState(store, {
            stats: data,
            revenueChart: data.revenueChart,
            salesByCategory: data.salesByCategory,
            recentActivities: data.recentActivities,
            loading: false
          });
        })
      )
    ),
    loadAnalyticsData: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() => dashboardService.getAnalyticsData()),
        tap((data: any) => {
          patchState(store, {
            analyticsData: data,
            loading: false
          });
        })
      )
    ),
    loadReports: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() => dashboardService.getReports()),
        tap((data: any) => {
          patchState(store, {
            reports: data,
            loading: false
          });
        })
      )
    )
  }))
);

