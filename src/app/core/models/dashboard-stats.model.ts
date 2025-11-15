export interface DashboardStats {
  totalRevenue: StatCard;
  totalSales: StatCard;
  activeUsers: StatCard;
  conversionRate: StatCard;
}

export interface StatCard {
  value: number;
  label: string;
  trend: number;
  trendDirection: 'up' | 'down';
  icon: string;
  color: string;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
  tension?: number;
}

export interface SalesData {
  category: string;
  amount: number;
  percentage: number;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  timestamp: Date;
  status: 'success' | 'warning' | 'error' | 'info';
}

