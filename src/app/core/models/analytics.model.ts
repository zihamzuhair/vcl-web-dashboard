import { ChartData } from './dashboard-stats.model';

export interface AnalyticsData {
  trafficOverview: ChartData;
  userAcquisition: ChartData;
  deviceStats: ChartData;
  conversionFunnel: ChartData;
  geographicData: GeographicData[];
  realtimeMetrics: RealtimeMetrics;
}

export interface GeographicData {
  country: string;
  users: number;
  sessions: number;
  bounceRate: number;
}

export interface RealtimeMetrics {
  activeUsers: number;
  pageViews: number;
  avgSessionDuration: string;
  newSessions: number;
}

