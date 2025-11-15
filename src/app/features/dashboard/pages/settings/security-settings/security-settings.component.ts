import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/components/button/button.component';
import { slideInAnimation } from '@shared/animations/route-animations';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-security-settings',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  templateUrl: './security-settings.component.html',
  styleUrls: ['./security-settings.component.scss'],
  animations: [slideInAnimation]
})
export class SecuritySettingsComponent {
  changePassword(): void {
    Swal.fire({
      title: 'Change Password',
      html: 'Password change feature will be implemented here.',
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3b82f6'
    });
  }

  enable2FA(): void {
    Swal.fire({
      title: 'Enable Two-Factor Authentication',
      html: 'Two-factor authentication setup will be implemented here.',
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3b82f6'
    });
  }

  viewSessions(): void {
    Swal.fire({
      title: 'Active Sessions',
      html: 'Session management will be implemented here.',
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3b82f6'
    });
  }
}

