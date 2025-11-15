import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ButtonComponent } from '@shared/components/button/button.component';
import { slideInAnimation } from '@shared/animations/route-animations';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-notifications-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputSwitchModule, ButtonComponent],
  templateUrl: './notifications-settings.component.html',
  styleUrls: ['./notifications-settings.component.scss'],
  animations: [slideInAnimation]
})
export class NotificationsSettingsComponent {
  settings = signal({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyReport: true,
    monthlyReport: true,
    newFeatures: true,
    securityAlerts: true,
    marketingEmails: false
  });

  saveChanges(): void {
    Swal.fire({
      title: 'Success!',
      text: 'Notification settings saved successfully.',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }
}

