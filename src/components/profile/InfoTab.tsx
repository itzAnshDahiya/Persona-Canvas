import React from 'react';
import { ProfileInfo, ValidationErrors } from '@/types/profile';
import { FormInput } from '@/components/ui/form-input';
import { validateProfileInfo } from '@/utils/validation';

interface InfoTabProps {
  info: ProfileInfo;
  onInfoChange: (info: ProfileInfo) => void;
  errors: Partial<ValidationErrors>;
  onValidationChange: (errors: Partial<ValidationErrors>) => void;
}

export const InfoTab: React.FC<InfoTabProps> = ({ 
  info, 
  onInfoChange, 
  errors, 
  onValidationChange 
}) => {
  const handleFieldChange = (field: keyof ProfileInfo, value: string) => {
    const newInfo = { ...info, [field]: value };
    onInfoChange(newInfo);
    
    // Real-time validation
    const newErrors = validateProfileInfo(newInfo);
    onValidationChange(newErrors);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="First Name"
          type="text"
          value={info.firstName}
          onChange={(e) => handleFieldChange('firstName', e.target.value)}
          error={errors.firstName}
          isValid={!errors.firstName && info.firstName.trim().length > 0}
          placeholder="Enter your first name"
          autoComplete="given-name"
        />
        
        <FormInput
          label="Last Name"
          type="text"
          value={info.lastName}
          onChange={(e) => handleFieldChange('lastName', e.target.value)}
          error={errors.lastName}
          isValid={!errors.lastName && info.lastName.trim().length > 0}
          placeholder="Enter your last name"
          autoComplete="family-name"
        />
      </div>
      
      <FormInput
        label="Email Address"
        type="email"
        value={info.email}
        onChange={(e) => handleFieldChange('email', e.target.value)}
        error={errors.email}
        isValid={!errors.email && info.email.trim().length > 0}
        placeholder="Enter your email address"
        autoComplete="email"
      />
      
      <FormInput
        label="Phone Number"
        type="tel"
        value={info.phone}
        onChange={(e) => handleFieldChange('phone', e.target.value)}
        error={errors.phone}
        isValid={!errors.phone && info.phone.trim().length > 0}
        placeholder="+91-9876-543210"
        autoComplete="tel"
      />
      
      <div className="mt-6">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">Tip:</span> Phone format should be: +[country]-[area]-[number] (e.g., +91-9876-543210)
        </p>
      </div>
    </div>
  );
};