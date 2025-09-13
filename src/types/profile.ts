export interface ProfileInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Address {
  street: string;
  city: string;
  country: string;
}

export interface ProfileAddresses {
  home: Address | null;
  work: Address | null;
  other: Address | null;
}

export type ThemeType = 'blue' | 'dark' | 'dynamic';

export interface ProfileData {
  info: ProfileInfo;
  theme: ThemeType;
  addresses: ProfileAddresses;
}

export interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  addresses?: {
    home?: Partial<Record<keyof Address, string>>;
    work?: Partial<Record<keyof Address, string>>;
    other?: Partial<Record<keyof Address, string>>;
  };
}

export type AddressType = 'home' | 'work' | 'other';