import { ProfileInfo, ValidationErrors, Address } from '@/types/profile';

export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'Email is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  return undefined;
};

export const validatePhone = (phone: string): string | undefined => {
  if (!phone.trim()) return 'Phone number is required';
  // Support international formats: +91-9876543210, +1-555-123-4567, etc.
  const phoneRegex = /^\+\d{1,4}-\d{3,4}-\d{6,10}$/;
  if (!phoneRegex.test(phone)) return 'Please enter phone in format: +XX-XXX-XXXXXXXX';
  return undefined;
};

export const validateRequired = (value: string, fieldName: string): string | undefined => {
  if (!value.trim()) return `${fieldName} is required`;
  return undefined;
};

export const validateAddress = (address: Address): Partial<Record<keyof Address, string>> => {
  const errors: Partial<Record<keyof Address, string>> = {};
  
  if (!address.street.trim()) errors.street = 'Street is required';
  if (!address.city.trim()) errors.city = 'City is required';
  if (!address.country.trim()) errors.country = 'Country is required';
  
  return errors;
};

export const validateProfileInfo = (info: ProfileInfo): Partial<ValidationErrors> => {
  const errors: Partial<ValidationErrors> = {};
  
  const firstNameError = validateRequired(info.firstName, 'First name');
  const lastNameError = validateRequired(info.lastName, 'Last name');
  const emailError = validateEmail(info.email);
  const phoneError = validatePhone(info.phone);
  
  if (firstNameError) errors.firstName = firstNameError;
  if (lastNameError) errors.lastName = lastNameError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  
  return errors;
};