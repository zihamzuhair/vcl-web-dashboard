export interface DashboardStats {
  cards: StatCard[];
  recentActivities: Activity[];
}

export interface StatCard {
  value: number;
  label: string;
  trend: number;
  trendDirection: 'up' | 'down';
  icon: string;
  color: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  timestamp: Date;
  status: 'success' | 'warning' | 'error' | 'info';
}

