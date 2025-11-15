import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private readonly dataUrl = '/data';

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<any> {
    return this.http.get(`${this.dataUrl}/dashboard-stats.json`);
  }

  getAnalyticsData(): Observable<any> {
    return this.http.get(`${this.dataUrl}/analytics-data.json`);
  }

  getReports(): Observable<any> {
    return this.http.get(`${this.dataUrl}/reports.json`);
  }
}

