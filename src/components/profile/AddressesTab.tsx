import React, { useState } from 'react';
import { Address, ProfileAddresses, AddressType, ValidationErrors } from '@/types/profile';
import { FormInput } from '@/components/ui/form-input';
import { validateAddress } from '@/utils/validation';
import { cn } from '@/lib/utils';

interface AddressesTabProps {
  addresses: ProfileAddresses;
  onAddressesChange: (addresses: ProfileAddresses) => void;
  errors: Partial<ValidationErrors>;
  onValidationChange: (errors: Partial<ValidationErrors>) => void;
}

const ADDRESS_TYPES: { key: AddressType; label: string; icon: string }[] = [
  { key: 'home', label: 'Home Address', icon: '🏠' },
  { key: 'work', label: 'Work Address', icon: '🏢' },
  { key: 'other', label: 'Other Address', icon: '📍' }
];

const DEFAULT_ADDRESS: Address = {
  street: '',
  city: '',
  country: ''
};

export const AddressesTab: React.FC<AddressesTabProps> = ({ 
  addresses, 
  onAddressesChange, 
  errors, 
  onValidationChange 
}) => {
  const [openSection, setOpenSection] = useState<AddressType | null>('home');
  const [useSameAsHome, setUseSameAsHome] = useState({
    work: false,
    other: false
  });

  const handleAddressChange = (type: AddressType, field: keyof Address, value: string) => {
    const currentAddress = addresses[type] || DEFAULT_ADDRESS;
    const newAddress = { ...currentAddress, [field]: value };
    
    const newAddresses = { ...addresses, [type]: newAddress };
    onAddressesChange(newAddresses);
    
    // Validate the specific address
    const addressErrors = validateAddress(newAddress);
    const newErrors = {
      ...errors,
      addresses: {
        ...errors.addresses,
        [type]: addressErrors
      }
    };
    onValidationChange(newErrors);
  };

  const handleSectionToggle = (type: AddressType) => {
    setOpenSection(openSection === type ? null : type);
  };

  const handleUseSameAsHome = (type: 'work' | 'other', checked: boolean) => {
    setUseSameAsHome(prev => ({ ...prev, [type]: checked }));
    
    if (checked && addresses.home) {
      const newAddresses = { ...addresses, [type]: { ...addresses.home } };
      onAddressesChange(newAddresses);
    }
  };

  const renderAddressForm = (type: AddressType) => {
    const address = addresses[type] || DEFAULT_ADDRESS;
    const addressErrors = errors.addresses?.[type] || {};
    const canUseSameAsHome = type !== 'home' && addresses.home;
    const isUsingSameAsHome = useSameAsHome[type as 'work' | 'other'];
    
    return (
      <div className="space-y-4 animate-slide-up">
        {canUseSameAsHome && (
          <div className="flex items-center space-x-3 mb-4">
            <input
              type="checkbox"
              id={`same-as-home-${type}`}
              checked={isUsingSameAsHome}
              onChange={(e) => handleUseSameAsHome(type as 'work' | 'other', e.target.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
            />
            <label 
              htmlFor={`same-as-home-${type}`}
              className="text-sm font-medium text-foreground cursor-pointer"
            >
              Use same as Home address
            </label>
          </div>
        )}
        
        <div className={cn("space-y-4", isUsingSameAsHome && "opacity-50 pointer-events-none")}>
          <FormInput
            label="Street Address"
            value={address.street}
            onChange={(e) => handleAddressChange(type, 'street', e.target.value)}
            error={addressErrors.street}
            isValid={!addressErrors.street && address.street.trim().length > 0}
            placeholder="Enter street address"
            disabled={isUsingSameAsHome}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="City"
              value={address.city}
              onChange={(e) => handleAddressChange(type, 'city', e.target.value)}
              error={addressErrors.city}
              isValid={!addressErrors.city && address.city.trim().length > 0}
              placeholder="Enter city"
              disabled={isUsingSameAsHome}
            />
            
            <FormInput
              label="Country"
              value={address.country}
              onChange={(e) => handleAddressChange(type, 'country', e.target.value)}
              error={addressErrors.country}
              isValid={!addressErrors.country && address.country.trim().length > 0}
              placeholder="Enter country"
              disabled={isUsingSameAsHome}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="space-y-2 mb-6">
        <h3 className="text-lg font-semibold text-foreground">Address Information</h3>
        <p className="text-muted-foreground">
          Manage your addresses. Only one section can be open at a time.
        </p>
      </div>

      <div className="space-y-3">
        {ADDRESS_TYPES.map(({ key, label, icon }) => {
          const isOpen = openSection === key;
          const hasData = addresses[key] && (
            addresses[key]!.street || addresses[key]!.city || addresses[key]!.country
          );
          const hasErrors = errors.addresses?.[key] && 
            Object.keys(errors.addresses[key]!).length > 0;

          return (
            <div key={key} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => handleSectionToggle(key)}
                className={cn(
                  "w-full px-6 py-4 text-left transition-all duration-200",
                  "flex items-center justify-between bg-card hover:bg-secondary/50",
                  isOpen && "bg-secondary border-b border-border",
                  hasErrors && "border-l-4 border-l-destructive"
                )}
                aria-expanded={isOpen}
                aria-controls={`address-section-${key}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <h4 className="font-medium text-foreground">{label}</h4>
                    {hasData && !isOpen && (
                      <p className="text-sm text-muted-foreground truncate max-w-md">
                        {addresses[key]!.street}, {addresses[key]!.city}, {addresses[key]!.country}
                      </p>
                    )}
                    {hasErrors && (
                      <p className="text-sm text-destructive">Please fix validation errors</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {hasData && (
                    <div className="w-2 h-2 bg-success rounded-full" title="Has data" />
                  )}
                  <svg
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              {isOpen && (
                <div 
                  id={`address-section-${key}`}
                  className="px-6 py-6 bg-card border-t border-border"
                >
                  {renderAddressForm(key)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};