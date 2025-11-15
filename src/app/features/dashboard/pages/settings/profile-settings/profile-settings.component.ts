import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonComponent } from '@shared/components/button/button.component';
import { slideInAnimation } from '@shared/animations/route-animations';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputTextModule, ButtonComponent],
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss'],
  animations: [slideInAnimation]
})
export class ProfileSettingsComponent {
  settings = signal({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    company: 'Acme Corporation',
    position: 'Software Engineer',
    bio: 'Passionate developer with 5+ years of experience in web technologies.',
    website: 'https://johndoe.com',
    location: 'New York, USA'
  });

  saveChanges(): void {
    Swal.fire({
      title: 'Success!',
      text: 'Profile settings saved successfully.',
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  }
}
