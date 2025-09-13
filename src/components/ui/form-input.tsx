import React from 'react';
import { cn } from '@/lib/utils';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isValid?: boolean;
}

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, isValid, className, ...props }, ref) => {
    const inputId = React.useId();
    const errorId = React.useId();

    return (
      <div className="space-y-2">
        <label 
          htmlFor={inputId}
          className="block text-sm font-medium text-foreground"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? 'true' : 'false'}
          className={cn(
            "w-full px-4 py-3 rounded-lg border transition-all duration-200",
            "bg-card text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
            "hover:border-primary/50",
            error && "border-destructive focus:ring-destructive",
            isValid && "border-success focus:ring-success",
            className
          )}
          {...props}
        />
        {error && (
          <p id={errorId} className="text-sm text-destructive flex items-center gap-1">
            <span className="w-4 h-4 text-destructive">⚠</span>
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';