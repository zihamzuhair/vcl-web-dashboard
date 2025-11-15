/**
 * Calculate password strength based on various criteria
 * Returns: 'weak', 'medium', or 'strong'
 * 
 * Criteria:
 * - Length >= 8 characters
 * - Contains uppercase letter
 * - Contains lowercase letter
 * - Contains number
 * - Contains special character
 */
export function calculatePasswordStrength(password: string): 'weak' | 'medium' | 'strong' {
  if (!password || password.length === 0) {
    return 'weak';
  }

  let strength = 0;

  // Length check
  if (password.length >= 8) {
    strength++;
  }
  if (password.length >= 12) {
    strength++;
  }

  // Character variety checks
  if (/[a-z]/.test(password)) {
    strength++;
  }
  if (/[A-Z]/.test(password)) {
    strength++;
  }
  if (/\d/.test(password)) {
    strength++;
  }
  if (/[^a-zA-Z0-9]/.test(password)) {
    strength++;
  }

  // Determine strength level
  if (strength <= 2) {
    return 'weak';
  } else if (strength <= 4) {
    return 'medium';
  } else {
    return 'strong';
  }
}

/**
 * Get password strength percentage (0-100)
 */
export function getPasswordStrengthPercentage(password: string): number {
  const strength = calculatePasswordStrength(password);
  
  switch (strength) {
    case 'weak':
      return 33;
    case 'medium':
      return 66;
    case 'strong':
      return 100;
    default:
      return 0;
  }
}

/**
 * Get password strength color for UI
 */
export function getPasswordStrengthColor(password: string): string {
  const strength = calculatePasswordStrength(password);
  
  switch (strength) {
    case 'weak':
      return '#ef4444'; // red
    case 'medium':
      return '#eab308'; // yellow
    case 'strong':
      return '#22c55e'; // green
    default:
      return '#d1d5db'; // gray
  }
}

