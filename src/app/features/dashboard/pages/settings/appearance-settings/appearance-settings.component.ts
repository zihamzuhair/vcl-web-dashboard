import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonComponent } from '@shared/components/button/button.component';
import { slideInAnimation } from '@shared/animations/route-animations';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-appearance-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DropdownModule, ButtonComponent],
  templateUrl: './appearance-settings.component.html',
  styleUrls: ['./appearance-settings.component.scss'],
  animations: [slideInAnimation]
})
export class AppearanceSettingsComponent {
  settings = signal({
    theme: 'light',
    language: 'en',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h'
  });

  themeOptions = [
    { label: 'Light Mode', value: 'light', icon: 'pi-sun' },
    { label: 'Dark Mode', value: 'dark', icon: 'pi-moon' },
    { label: 'Auto (System)', value: 'auto', icon: 'pi-desktop' }
  ];

  languageOptions = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    { label: 'German', value: 'de' },
    { label: 'Japanese', value: 'ja' },
    { label: 'Chinese', value: 'zh' }
  ];

  timezoneOptions = [
    { label: 'UTC', value: 'UTC' },
    { label: 'EST (New York)', value: 'America/New_York' },
    { label: 'PST (Los Angeles)', value: 'America/Los_Angeles' },
    { label: 'GMT (London)', value: 'Europe/London' },
    { label: 'CET (Paris)', value: 'Europe/Paris' },
    { label: 'JST (Tokyo)', value: 'Asia/Tokyo' }
  ];

  dateFormatOptions = [
    { label: 'MM/DD/YYYY', value: 'MM/DD/YYYY' },
    { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
    { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' }
  ];

  timeFormatOptions = [
    { label: '12 Hour (AM/PM)', value: '12h' },
    { label: '24 Hour', value: '24h' }
  ];

  getCurrentDateExample(): string {
    const now = new Date();
    switch (this.settings().dateFormat) {
      case 'MM/DD/YYYY':
        return `${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')}/${now.getFullYear()}`;
      case 'DD/MM/YYYY':
        return `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
      case 'YYYY-MM-DD':
        return `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
      default:
        return 'MM/DD/YYYY';
    }
  }

  getCurrentTimeExample(): string {
    const now = new Date();
    if (this.settings().timeFormat === '12h') {
      const hours = now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
      return `${hours}:${minutes} ${ampm}`;
    } else {
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }
  }

  saveChanges(): void {
    Swal.fire({
      title: 'Success!',
      text: 'Appearance settings saved successfully.',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }
}

