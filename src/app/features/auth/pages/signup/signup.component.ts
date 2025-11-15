import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { AuthService } from '@core/services/auth.service';
import { passwordMatchValidator } from '@core/validators/password-match.validator';
import { passwordStrengthValidator } from '@core/validators/password-strength.validator';
import { calculatePasswordStrength } from '@core/helpers/password-strength';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    TitleCasePipe
  ],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  signupForm!: FormGroup;
  loading = signal(false);
  errorMessage = signal('');

  passwordStrength = computed(() => {
    const password = this.signupForm?.get('password')?.value || '';
    return calculatePasswordStrength(password);
  });

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        passwordStrengthValidator()
      ]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    }, {
      validators: [passwordMatchValidator()]
    });
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      this.loading.set(true);
      this.errorMessage.set('');

      const { name, email, password } = this.signupForm.value;

      // Simulate API call with timeout
      setTimeout(() => {
        const result = this.authService.signup(name, email, password);
        
        if (result.success) {
          // Auto login after successful signup
          this.authService.login(email, password, false);
          this.router.navigate(['/dashboard/overview']);
        } else {
          this.errorMessage.set(result.message || 'Failed to create account');
          this.loading.set(false);
        }
      }, 1000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.signupForm.controls).forEach(key => {
        this.signupForm.get(key)?.markAsTouched();
      });
    }
  }
}
