import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    PasswordModule,
    CheckboxModule
  ],
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  signinForm!: FormGroup;
  loading = signal(false);
  errorMessage = signal('');
  private returnUrl: string = '/dashboard/overview';

  ngOnInit(): void {
    // Get return URL from route parameters or default to dashboard
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard/overview';
    this.initForm();
  }

  private initForm(): void {
    this.signinForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.signinForm.valid) {
      this.loading.set(true);
      this.errorMessage.set('');

      const { email, password, rememberMe } = this.signinForm.value;

      // Simulate API call with timeout
      setTimeout(() => {
        const result = this.authService.login(email, password, rememberMe);
        
        if (result.success) {
          // Redirect to return URL or dashboard
          this.router.navigateByUrl(this.returnUrl);
        } else {
          this.errorMessage.set(result.message || 'Invalid email or password');
          this.loading.set(false);
        }
      }, 1000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.signinForm.controls).forEach(key => {
        this.signinForm.get(key)?.markAsTouched();
      });
    }
  }
}
