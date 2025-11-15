import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@shared/components/card/card.component';
import { StatCardComponent } from '@shared/components/stat-card/stat-card.component';
import { TimeAgoPipe } from '@shared/pipes/time-ago.pipe';
import { DashboardStore } from '../../services/dashboard.store';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    StatCardComponent,
    TimeAgoPipe
  ],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.scss']
})
export class OverviewComponent implements OnInit {
  store = inject(DashboardStore);

  ngOnInit(): void {
    this.store.loadDashboardStats();
  }
}

