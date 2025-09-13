import React, { useState } from 'react';
import { ProfileData, ProfileInfo, ProfileAddresses, ThemeType, ValidationErrors } from '@/types/profile';
import { InfoTab } from './InfoTab';
import { ThemesTab } from './ThemesTab';
import { AddressesTab } from './AddressesTab';
import { JSONPreview } from './JSONPreview';
import { ThemeButton } from '@/components/ui/theme-button';
import { cn } from '@/lib/utils';

type TabType = 'info' | 'themes' | 'addresses';

const TABS: { key: TabType; label: string; icon: string }[] = [
  { key: 'info', label: 'Personal Info', icon: '👤' },
  { key: 'themes', label: 'Themes', icon: '🎨' },
  { key: 'addresses', label: 'Addresses', icon: '📍' }
];

const INITIAL_INFO: ProfileInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
};

const INITIAL_ADDRESSES: ProfileAddresses = {
  home: null,
  work: null,
  other: null
};

export const ProfileCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const [profileInfo, setProfileInfo] = useState<ProfileInfo>(INITIAL_INFO);
  const [selectedTheme, setSelectedTheme] = useState<ThemeType>('blue');
  const [addresses, setAddresses] = useState<ProfileAddresses>(INITIAL_ADDRESSES);
  const [validationErrors, setValidationErrors] = useState<Partial<ValidationErrors>>({});
  const [showPreview, setShowPreview] = useState(false);

  const handleSave = () => {
    // Construct the final payload
    const payload: ProfileData = {
      info: profileInfo,
      theme: selectedTheme,
      addresses: addresses
    };

    // Log to console
    console.log('Profile Data Saved:', payload);
    
    // Show preview modal
    setShowPreview(true);
  };

  const hasValidationErrors = () => {
    return (
      Object.keys(validationErrors).length > 0 &&
      (validationErrors.firstName || 
       validationErrors.lastName || 
       validationErrors.email || 
       validationErrors.phone ||
       (validationErrors.addresses && 
         Object.values(validationErrors.addresses).some(addr => 
           addr && Object.keys(addr).length > 0
         )
       ))
    );
  };

  const isFormComplete = () => {
    return (
      profileInfo.firstName.trim() &&
      profileInfo.lastName.trim() &&
      profileInfo.email.trim() &&
      profileInfo.phone.trim() &&
      !hasValidationErrors()
    );
  };

  const getTabContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <InfoTab
            info={profileInfo}
            onInfoChange={setProfileInfo}
            errors={validationErrors}
            onValidationChange={setValidationErrors}
          />
        );
      case 'themes':
        return (
          <ThemesTab
            selectedTheme={selectedTheme}
            onThemeChange={setSelectedTheme}
          />
        );
      case 'addresses':
        return (
          <AddressesTab
            addresses={addresses}
            onAddressesChange={setAddresses}
            errors={validationErrors}
            onValidationChange={setValidationErrors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-card p-8 border-b border-border">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile Manager</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Manage your personal information, customize themes, and organize your addresses 
              all in one place. Changes are validated in real-time.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border bg-card">
          <nav className="flex space-x-0" role="tablist">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              const hasErrors = tab.key === 'info' && hasValidationErrors();
              
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${tab.key}`}
                  className={cn(
                    "flex-1 px-6 py-4 text-center font-medium transition-all duration-200 relative",
                    "border-b-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset",
                    isActive 
                      ? "text-primary border-primary bg-primary/5" 
                      : "text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/30",
                    hasErrors && "text-destructive"
                  )}
                  onClick={() => setActiveTab(tab.key)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-lg">{tab.icon}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </div>
                  {hasErrors && (
                    <div className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          <div
            id={`tabpanel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="min-h-[400px]"
          >
            {getTabContent()}
          </div>
        </div>

        {/* Footer with Save Button */}
        <div className="border-t border-border bg-muted/20 p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {isFormComplete() ? (
                <span className="text-success font-medium">✓ Form is complete and valid</span>
              ) : (
                <span>Fill in all required fields to save your profile</span>
              )}
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-sm text-muted-foreground">
                Theme: <span className="font-medium capitalize">{selectedTheme}</span>
              </div>
              
              <ThemeButton
                variant={isFormComplete() ? 'primary' : 'outline'}
                size="md"
                onClick={handleSave}
                disabled={!isFormComplete()}
                className={cn(
                  "min-w-[120px] font-semibold",
                  isFormComplete() && "shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                )}
              >
                {isFormComplete() ? (
                  <>
                    <span className="mr-2">💾</span>
                    Save Profile
                  </>
                ) : (
                  <>
                    <span className="mr-2">⚠</span>
                    Complete Form
                  </>
                )}
              </ThemeButton>
            </div>
          </div>
        </div>
      </div>

      {/* JSON Preview Modal */}
      <JSONPreview
        data={{
          info: profileInfo,
          theme: selectedTheme,
          addresses: addresses
        }}
        isVisible={showPreview}
        onClose={() => setShowPreview(false)}
      />
    </>
  );
};