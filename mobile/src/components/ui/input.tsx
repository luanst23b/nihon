import * as React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { cn } from '@/src/lib/utils';
import { useHaruTheme } from '@/src/theme/tokens';

type TextInputRef = React.ComponentRef<typeof TextInput>;

export const Input = React.forwardRef<TextInputRef, TextInputProps>(
  ({ className, placeholderTextColor, style, ...props }, ref) => {
    const { tokens } = useHaruTheme();
    return (
      <TextInput
        ref={ref}
        placeholderTextColor={placeholderTextColor ?? tokens.textSecondary}
        className={cn(
          'min-h-12 w-full rounded-2xl border px-4 py-2.5 font-sans text-base',
          className,
        )}
        style={[
          {
            backgroundColor: tokens.card,
            borderColor: tokens.border,
            color: tokens.textPrimary,
          },
          style,
        ]}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';
