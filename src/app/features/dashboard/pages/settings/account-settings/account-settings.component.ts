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
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputSwitchModule, DropdownModule, ButtonComponent],
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss'],
  animations: [slideInAnimation]
})
export class AccountSettingsComponent {
  settings = signal({
    accountType: 'premium',
    autoSave: true,
    emailDigest: 'daily',
    dataExport: true,
    apiAccess: false,
    betaFeatures: true
  });

  accountTypes = [
    { label: 'Free', value: 'free' },
    { label: 'Premium', value: 'premium' },
    { label: 'Enterprise', value: 'enterprise' }
  ];

  emailDigestOptions = [
    { label: 'Never', value: 'never' },
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' }
  ];

  exportData(): void {
    Swal.fire({
      title: 'Export Your Data',
      html: 'We will prepare your data export and send it to your email within 24 hours.',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Request Export',
      confirmButtonColor: '#3b82f6',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Export Requested!',
          text: 'You will receive an email with your data export link.',
          icon: 'success',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true
        });
      }
    });
  }

  deleteAccount(): void {
    Swal.fire({
      title: 'Delete Account?',
      html: 'This action is <strong>irreversible</strong>. All your data will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete My Account',
      confirmButtonColor: '#ef4444',
      cancelButtonText: 'Cancel',
      cancelButtonColor: '#6b7280'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Account Deleted',
          text: 'Your account has been permanently deleted.',
          icon: 'success',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  saveChanges(): void {
    Swal.fire({
      title: 'Success!',
      text: 'Account settings saved successfully.',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }
}

