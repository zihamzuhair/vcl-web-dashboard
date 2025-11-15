import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-chart-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md p-6 fade-in">
      <h3 *ngIf="title" class="text-lg font-semibold text-gray-800 mb-4">{{ title }}</h3>
      <div class="chart-container" [style.height]="height">
        <canvas #chartCanvas></canvas>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    
    .chart-container {
      position: relative;
      width: 100%;
    }
    
    canvas {
      display: block;
      max-width: 100%;
      height: auto;
    }
  `]
})
export class ChartWidgetComponent implements OnInit {
  @Input() title?: string;
  @Input() chartConfig!: ChartConfiguration;
  @Input() height: string = '300px';
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  ngOnInit(): void {
    this.createChart();
  }

  private createChart(): void {
    if (this.chartCanvas && this.chartConfig) {
      const ctx = this.chartCanvas.nativeElement.getContext('2d');
      if (ctx) {
        this.chart = new Chart(ctx, {
          ...this.chartConfig,
          options: {
            ...this.chartConfig.options,
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
    }
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}

