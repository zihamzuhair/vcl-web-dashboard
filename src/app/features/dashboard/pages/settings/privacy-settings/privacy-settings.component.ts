import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputSwitchModule } from 'primeng/inputswitch';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonComponent } from '@shared/components/button/button.component';
import { slideInAnimation } from '@shared/animations/route-animations';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-privacy-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputSwitchModule, DropdownModule, ButtonComponent],
  templateUrl: './privacy-settings.component.html',
  styleUrls: ['./privacy-settings.component.scss'],
  animations: [slideInAnimation]
})
export class PrivacySettingsComponent {
  settings = signal({
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
    showActivity: true,
    allowIndexing: true,
    dataCollection: true,
    personalization: true,
    thirdPartySharing: false,
    analyticsTracking: true
  });

  visibilityOptions = [
    { label: 'Public', value: 'public' },
    { label: 'Friends Only', value: 'friends' },
    { label: 'Private', value: 'private' }
  ];

  downloadPrivacyReport(): void {
    Swal.fire({
      title: 'Privacy Report',
      html: 'Generating your privacy report. This will be emailed to you shortly.',
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3b82f6'
    });
  }

  manageDataRequests(): void {
    Swal.fire({
      title: 'Data Requests',
      html: 'You have no pending data requests.',
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3b82f6'
    });
  }

  saveChanges(): void {
    Swal.fire({
      title: 'Success!',
      text: 'Privacy settings saved successfully.',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }
}

