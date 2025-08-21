import { AGE_GROUP } from "@/lib/db/schema";

/**
 * Calculate age group based on date of birth
 * Children (0-18), Youth (19-29), Adults (30-60), Elders (60+)
 */
export function calculateAgeGroup(dateOfBirth: Date): typeof AGE_GROUP[keyof typeof AGE_GROUP] {
  const today = new Date();
  const age = today.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = today.getMonth() - dateOfBirth.getMonth();
  
  // Adjust age if birthday hasn't occurred this year
  const adjustedAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())
    ? age - 1
    : age;

  if (adjustedAge <= 18) return AGE_GROUP.CHILDREN;
  if (adjustedAge <= 29) return AGE_GROUP.YOUTH;
  if (adjustedAge <= 60) return AGE_GROUP.ADULT;
  return AGE_GROUP.ELDER;
}

/**
 * Format phone number to standard format
 */
export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format based on length
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11) {
    return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone; // Return original if format doesn't match
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number format
 */
export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s-()]{10,}$/;
  return phoneRegex.test(phone);
}

/**
 * Get member status badge color
 */
export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'visitor':
      return 'bg-blue-100 text-blue-800';
    case 'member':
      return 'bg-green-100 text-green-800';
    case 'inactive':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

/**
 * Get age group badge color
 */
export function getAgeGroupColor(ageGroup: string): string {
  switch (ageGroup.toLowerCase()) {
    case 'children':
      return 'bg-purple-100 text-purple-800';
    case 'youth':
      return 'bg-pink-100 text-pink-800';
    case 'adult':
      return 'bg-blue-100 text-blue-800';
    case 'elder':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dateOfBirth: Date): number {
  const today = new Date();
  const age = today.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = today.getMonth() - dateOfBirth.getMonth();
  
  return monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())
    ? age - 1
    : age;
} 