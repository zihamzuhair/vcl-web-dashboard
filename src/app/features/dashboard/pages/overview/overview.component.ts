import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@shared/components/card/card.component';
import { StatCardComponent } from '@shared/components/stat-card/stat-card.component';
import { ChartWidgetComponent } from '@shared/components/chart-widget/chart-widget.component';
import { TimeAgoPipe } from '@shared/pipes/time-ago.pipe';
import { DashboardStore } from '../../services/dashboard.store';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    StatCardComponent,
    ChartWidgetComponent,
    TimeAgoPipe
  ],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.scss']
})
export class OverviewComponent implements OnInit {
  store = inject(DashboardStore);
  
  revenueChartConfig?: ChartConfiguration;
  salesChartConfig?: ChartConfiguration;

  ngOnInit(): void {
    this.store.loadDashboardStats();
    
    // Setup charts after data loads
    setTimeout(() => {
      this.setupCharts();
    }, 100);
  }

  private setupCharts(): void {
    const revenueData = this.store.revenueChart();
    const salesData = this.store.salesByCategory();

    if (revenueData) {
      this.revenueChartConfig = {
        type: 'line',
        data: revenueData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top'
            }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      };
    }

    if (salesData) {
      this.salesChartConfig = {
        type: 'doughnut',
        data: salesData,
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
  }
}

