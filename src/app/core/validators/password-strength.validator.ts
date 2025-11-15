import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validator to check password strength
 * Requirements:
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - Minimum 8 characters (handled by Validators.minLength)
 * 
 * Usage:
 * this.form = this.fb.group({
 *   password: ['', [
 *     Validators.required,
 *     Validators.minLength(8),
 *     passwordStrengthValidator()
 *   ]]
 * });
 */
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
      return null;
    }

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);

    const passwordValid = hasUpperCase && hasLowerCase && hasNumber;

    return passwordValid ? null : { passwordStrength: true };
  };
}

