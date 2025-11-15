import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { HttpService } from '@core/services/http.service';
import { Activity, ApiResponse, DashboardStats, StatCard } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly httpService = inject(HttpService);

  getDashboardStats(): Observable<DashboardStats> {
    return this.httpService.get<ApiResponse<DashboardStats>>('/dashboard/overview').pipe(
      map(response => this.unwrapResponse(response)),
      map((data) => ({
        cards: this.normalizeCards(data.cards),
        recentActivities: (data.recentActivities ?? []).map(activity => this.mapActivity(activity))
      }))
    );
  }

  private mapActivity(activity: Activity): Activity {
    return {
      ...activity,
      timestamp: new Date(activity.timestamp)
    };
  }

  private normalizeCards(cards: StatCard[] | undefined): StatCard[] {
    if (!cards || !Array.isArray(cards)) {
      return [];
    }

    return cards.map(card => ({
      ...card,
      label: card.label || 'Stat',
      trend: card.trend ?? 0,
      trendDirection: card.trendDirection ?? 'up',
      icon: card.icon || 'pi-chart-line',
      color: card.color || '#3b82f6'
    }));
  }

  private unwrapResponse(response: ApiResponse<DashboardStats>): DashboardStats {
    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Unable to load dashboard stats.');
  }
}

