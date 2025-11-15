import { Injectable } from '@angular/core';
import { HttpService } from '@core/services/http.service';
import { Observable, map } from 'rxjs';
import { DashboardStats, Activity } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(private httpService: HttpService) {}

  getDashboardStats(): Observable<any> {
    return this.httpService.getDashboardStats();
  }

  getRevenueChart(): Observable<any> {
    return this.httpService.getDashboardStats().pipe(
      map((data: any) => data.revenueChart)
    );
  }

  getSalesByCategory(): Observable<any> {
    return this.httpService.getDashboardStats().pipe(
      map((data: any) => data.salesByCategory)
    );
  }

  getRecentActivities(): Observable<Activity[]> {
    return this.httpService.getDashboardStats().pipe(
      map((data: any) => data.recentActivities)
    );
  }

  getAnalyticsData(): Observable<any> {
    return this.httpService.getAnalyticsData();
  }

  getReports(): Observable<any> {
    return this.httpService.getReports();
  }
}

