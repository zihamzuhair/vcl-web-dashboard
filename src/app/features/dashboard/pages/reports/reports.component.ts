import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@shared/components/card/card.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DashboardStore } from '../../services/dashboard.store';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { Report } from '@core/models';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ButtonComponent,
    TableModule,
    TagModule,
    InputTextModule
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  store = inject(DashboardStore);

  ngOnInit(): void {
    this.store.loadReports();
  }

  getStatusSeverity(status: string): 'success' | 'warning' | 'danger' | 'info' {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'warning';
      case 'failed':
        return 'danger';
      default:
        return 'info';
    }
  }

  generateReport(): void {
    Swal.fire({
      title: 'Generate Report',
      text: 'Report generation started successfully!',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }

  downloadReport(report: Report): void {
    Swal.fire({
      title: 'Downloading',
      text: `Downloading ${report.name}...`,
      icon: 'info',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true
    });
  }

  viewReport(report: Report): void {
    Swal.fire({
      title: report.name,
      html: `
        <div class="text-left">
          <p><strong>Type:</strong> ${report.type}</p>
          <p><strong>Status:</strong> ${report.status}</p>
          <p><strong>Size:</strong> ${report.size}</p>
          <p><strong>Created by:</strong> ${report.createdBy}</p>
          <p><strong>Generated:</strong> ${new Date(report.generatedDate).toLocaleString()}</p>
        </div>
      `,
      icon: 'info'
    });
  }

  deleteReport(report: Report): void {
    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to delete "${report.name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Deleted!',
          text: 'Report has been deleted.',
          icon: 'success',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 2000
        });
      }
    });
  }
}

