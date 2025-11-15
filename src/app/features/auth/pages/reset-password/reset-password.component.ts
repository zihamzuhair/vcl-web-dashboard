import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { finalize } from 'rxjs';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule
  ],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  resetForm!: FormGroup;
  loading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.resetForm.valid) {
      this.loading.set(true);
      this.errorMessage.set('');
      this.successMessage.set('');

      const { email } = this.resetForm.value;

      this.authService.requestPasswordReset(email).pipe(
        finalize(() => this.loading.set(false))
      ).subscribe({
        next: (message) => {
          this.successMessage.set(message || 'Password reset instructions have been sent to your email.');
          this.resetForm.reset();
        },
        error: (error) => {
          const message = error?.error?.message || 'Failed to send reset instructions';
          this.errorMessage.set(message);
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.resetForm.controls).forEach(key => {
        this.resetForm.get(key)?.markAsTouched();
      });
    }
  }

  resendEmail(): void {
    const email = this.resetForm.value.email;
    if (email) {
      this.resetForm.patchValue({ email });
      this.successMessage.set('');
      this.onSubmit();
    }
  }
}
