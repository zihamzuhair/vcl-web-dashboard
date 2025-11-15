import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@shared/components/card/card.component';
import { ChartWidgetComponent } from '@shared/components/chart-widget/chart-widget.component';
import { DashboardStore } from '../../services/dashboard.store';
import { ChartConfiguration } from 'chart.js';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ChartWidgetComponent,
    TableModule
  ],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements OnInit {
  store = inject(DashboardStore);

  trafficChartConfig?: ChartConfiguration;
  acquisitionChartConfig?: ChartConfiguration;
  deviceChartConfig?: ChartConfiguration;
  funnelChartConfig?: ChartConfiguration;

  ngOnInit(): void {
    this.store.loadAnalyticsData();

    setTimeout(() => {
      this.setupCharts();
    }, 100);
  }

  private setupCharts(): void {
    const data = this.store.analyticsData();
    if (!data) return;

    // Traffic Overview Chart
    if (data.trafficOverview) {
      this.trafficChartConfig = {
        type: 'line',
        data: data.trafficOverview,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top'
            }
          }
        }
      };
    }

    // User Acquisition Chart
    if (data.userAcquisition) {
      this.acquisitionChartConfig = {
        type: 'bar',
        data: data.userAcquisition,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          }
        }
      };
    }

    // Device Stats Chart
    if (data.deviceStats) {
      this.deviceChartConfig = {
        type: 'doughnut',
        data: data.deviceStats,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'right'
            }
          }
        }
      };
    }

    // Conversion Funnel Chart
    if (data.conversionFunnel) {
      this.funnelChartConfig = {
        type: 'bar',
        data: data.conversionFunnel,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: 'y',
          plugins: {
            legend: {
              display: false
            }
          }
        }
      };
    }
  }
}

