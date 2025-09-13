import React, { useState } from 'react';
import { ProfileData } from '@/types/profile';
import { ThemeButton } from '@/components/ui/theme-button';
import { cn } from '@/lib/utils';

interface JSONPreviewProps {
  data: ProfileData;
  isVisible: boolean;
  onClose: () => void;
}

export const JSONPreview: React.FC<JSONPreviewProps> = ({ data, isVisible, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Profile Data Preview</h3>
            <p className="text-sm text-muted-foreground">
              Generated JSON payload ready for API submission
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeButton
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className={cn(
                "transition-all duration-200",
                copied && "bg-success text-success-foreground"
              )}
            >
              {copied ? (
                <>
                  <span className="mr-2">✓</span>
                  Copied!
                </>
              ) : (
                <>
                  <span className="mr-2">📋</span>
                  Copy
                </>
              )}
            </ThemeButton>
            <ThemeButton
              variant="outline"
              size="sm"
              onClick={onClose}
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
            >
              ✕
            </ThemeButton>
          </div>
        </div>

        {/* JSON Content */}
        <div className="p-6 overflow-auto max-h-[60vh]">
          <pre className="bg-muted/30 p-4 rounded-lg text-sm font-mono leading-relaxed overflow-x-auto">
            <code className="text-foreground">
              {JSON.stringify(data, null, 2)}
            </code>
          </pre>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">Size:</span> {JSON.stringify(data).length} characters
            </div>
            <div className="flex items-center space-x-3">
              <ThemeButton
                variant="secondary"
                size="sm"
                onClick={onClose}
              >
                Close Preview
              </ThemeButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};