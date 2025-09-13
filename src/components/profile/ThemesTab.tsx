import React, { useEffect, useState } from 'react';
import { ThemeType } from '@/types/profile';
import { ThemeButton } from '@/components/ui/theme-button';
import { cn } from '@/lib/utils';

interface ThemesTabProps {
  selectedTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

interface ThemeOption {
  id: ThemeType;
  name: string;
  description: string;
  preview: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'blue',
    name: 'Ocean Blue',
    description: 'Clean and professional blue theme',
    preview: 'bg-gradient-to-br from-blue-400 to-blue-600',
    colors: {
      primary: 'hsl(217, 91%, 60%)',
      secondary: 'hsl(210, 40%, 96%)',
      accent: 'hsl(217, 91%, 55%)'
    }
  },
  {
    id: 'dark',
    name: 'Midnight Dark',
    description: 'Elegant dark theme for focused work',
    preview: 'bg-gradient-to-br from-gray-700 to-gray-900',
    colors: {
      primary: 'hsl(220, 13%, 18%)',
      secondary: 'hsl(217, 33%, 17%)',
      accent: 'hsl(220, 13%, 25%)'
    }
  },
  {
    id: 'dynamic',
    name: 'Dynamic Colors',
    description: 'Colors adapt based on your logo/brand',
    preview: 'bg-gradient-to-br from-purple-400 via-pink-500 to-red-500',
    colors: {
      primary: 'hsl(280, 100%, 60%)',
      secondary: 'hsl(300, 80%, 90%)',
      accent: 'hsl(320, 100%, 55%)'
    }
  }
];

// Mock API call for dynamic theme
const fetchDynamicColors = async (): Promise<{ primary: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Mock response with a nice purple color
  return {
    primary: "#8B5CF6" // purple-500
  };
};

export const ThemesTab: React.FC<ThemesTabProps> = ({ selectedTheme, onThemeChange }) => {
  const [isLoadingDynamic, setIsLoadingDynamic] = useState(false);
  const [dynamicColor, setDynamicColor] = useState<string | null>(null);

  const handleThemeSelect = async (theme: ThemeType) => {
    if (theme === 'dynamic') {
      setIsLoadingDynamic(true);
      try {
        const colors = await fetchDynamicColors();
        setDynamicColor(colors.primary);
        
        // Apply dynamic theme to CSS custom properties
        const root = document.documentElement;
        const hslColor = hexToHsl(colors.primary);
        root.style.setProperty('--theme-dynamic', hslColor);
        root.style.setProperty('--primary', hslColor);
        
      } catch (error) {
        console.error('Failed to fetch dynamic colors:', error);
      } finally {
        setIsLoadingDynamic(false);
      }
    } else {
      // Reset dynamic color
      setDynamicColor(null);
      const root = document.documentElement;
      
      if (theme === 'blue') {
        root.style.setProperty('--primary', '217 91% 60%');
      } else if (theme === 'dark') {
        root.style.setProperty('--primary', '220 13% 18%');
      }
    }
    
    onThemeChange(theme);
  };

  // Convert hex to HSL
  const hexToHsl = (hex: string): string => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Choose Your Theme</h3>
        <p className="text-muted-foreground">
          Select a theme that matches your style and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {THEME_OPTIONS.map((theme) => (
          <div
            key={theme.id}
            className={cn(
              "relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer group",
              "hover:shadow-lg hover:scale-[1.02]",
              selectedTheme === theme.id 
                ? "border-primary bg-primary/5 shadow-lg" 
                : "border-border hover:border-primary/50 bg-card"
            )}
            onClick={() => handleThemeSelect(theme.id)}
            role="button"
            tabIndex={0}
            aria-pressed={selectedTheme === theme.id}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleThemeSelect(theme.id);
              }
            }}
          >
            {/* Theme preview */}
            <div className={cn(
              "w-full h-16 rounded-lg mb-4 relative overflow-hidden",
              theme.preview
            )}>
              {theme.id === 'dynamic' && isLoadingDynamic && (
                <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              {theme.id === 'dynamic' && dynamicColor && (
                <div 
                  className="absolute inset-0"
                  style={{ backgroundColor: dynamicColor }}
                />
              )}
            </div>

            {/* Theme info */}
            <h4 className="font-semibold text-foreground mb-2">{theme.name}</h4>
            <p className="text-sm text-muted-foreground mb-4">{theme.description}</p>

            {/* Selection indicator */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {Object.values(theme.colors).map((color, index) => (
                  <div
                    key={index}
                    className="w-4 h-4 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              
              {selectedTheme === theme.id && (
                <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
              )}
            </div>

            {theme.id === 'dynamic' && dynamicColor && (
              <div className="mt-3 p-2 bg-secondary rounded text-xs text-center">
                <span className="text-muted-foreground">API Color: </span>
                <code className="text-foreground font-mono">{dynamicColor}</code>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedTheme === 'dynamic' && (
        <div className="mt-6 p-4 bg-secondary/50 rounded-lg border border-border">
          <h4 className="font-medium text-foreground mb-2">Dynamic Theme Active</h4>
          <p className="text-sm text-muted-foreground">
            Colors are fetched from the brand API and applied automatically. 
            {dynamicColor && ` Current brand color: ${dynamicColor}`}
          </p>
        </div>
      )}
    </div>
  );
};