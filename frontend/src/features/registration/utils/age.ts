import { ADULT_AGE_THRESHOLD } from "../constants/registrationOptions";

export function calculateAge(dateOfBirth: string): number | null {
  if (!dateOfBirth) return null;

  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return age;
}

export function requiresParentInfo(dateOfBirth: string): boolean {
  const age = calculateAge(dateOfBirth);
  if (age === null) return true;
  return age < ADULT_AGE_THRESHOLD;
}

export function formatAgeLabel(dateOfBirth: string): string | null {
  const age = calculateAge(dateOfBirth);
  if (age === null) return null;
  return `${age} years old`;
}
