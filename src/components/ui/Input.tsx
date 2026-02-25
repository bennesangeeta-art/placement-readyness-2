import { cn } from '../../lib/utils';
import { type InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          // Base styles
          'flex w-full bg-transparent transition-all duration-150 ease-in-out',
          'border border-foreground/20 rounded-[6px]',
          'placeholder:text-foreground/40',
          
          // Focus styles - clean, no heavy shadows
          'focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20',
          
          // Disabled styles
          'disabled:opacity-50 disabled:cursor-not-allowed',
          
          // Size
          'px-4 py-2.5 text-base',
          
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };
