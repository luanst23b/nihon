import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import {
  ActivityIndicator,
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
} from 'react-native';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { cn } from '@/src/lib/utils';
import { useHaruTheme } from '@/src/theme/tokens';
import { TextClassContext, TextColorContext } from './text';

const buttonVariants = cva(
  'group flex-row items-center justify-center gap-2 rounded-2xl px-4 transition-opacity active:opacity-85',
  {
    variants: {
      variant: {
        default: '',
        hanko: '',
        secondary: 'border',
        outline: 'border',
        ghost: 'bg-transparent',
        destructive: '',
      },
      size: {
        default: 'min-h-12 px-5 py-3',
        sm: 'min-h-10 rounded-xl px-3.5 py-2',
        lg: 'min-h-14 rounded-2xl px-6 py-3.5',
        icon: 'h-11 w-11 px-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const buttonTextVariants = cva('font-sans-semibold text-sm text-center', {
  variants: {
    variant: {
      default: 'text-white',
      hanko: 'text-white',
      secondary: '',
      outline: '',
      ghost: '',
      destructive: 'text-white',
    },
    size: {
      default: 'text-sm',
      sm: 'text-xs',
      lg: 'text-base',
      icon: 'text-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export type ButtonProps = Omit<PressableProps, 'children'> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
    haptic?: 'light' | 'selection' | 'none';
    className?: string;
    children?: React.ReactNode;
  };

export function Button({
  className,
  variant = 'default',
  size,
  loading = false,
  disabled,
  haptic = 'light',
  onPress,
  children,
  style,
  ...props
}: ButtonProps) {
  const { tokens } = useHaruTheme();
  const isDisabled = Boolean(disabled || loading);

  const handlePress = (e: GestureResponderEvent) => {
    if (isDisabled) return;
    if (haptic === 'light') hapticLight();
    else if (haptic === 'selection') hapticSelection();
    onPress?.(e);
  };

  const v = variant ?? 'default';
  const bgColor =
    v === 'default'
      ? tokens.primary
      : v === 'hanko' || v === 'destructive'
        ? tokens.accent
        : v === 'secondary'
          ? tokens.warmSand
          : v === 'outline'
            ? tokens.card
            : 'transparent';

  const borderColor =
    v === 'secondary' || v === 'outline' ? tokens.border : 'transparent';

  const fgColor =
    v === 'default' || v === 'hanko' || v === 'destructive'
      ? '#FFFFFF'
      : tokens.textPrimary;

  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <TextColorContext.Provider value={fgColor}>
        <Pressable
          accessibilityRole="button"
          disabled={isDisabled}
          onPress={handlePress}
          className={cn(
            buttonVariants({ variant, size }),
            isDisabled && 'opacity-50',
            className,
          )}
          style={[
            {
              backgroundColor: bgColor,
              borderColor,
              borderWidth: v === 'secondary' || v === 'outline' ? 1 : 0,
            },
            typeof style === 'function' ? undefined : style,
          ]}
          {...props}
        >
          {loading && (
            <ActivityIndicator
              size="small"
              color={
                v === 'outline' || v === 'secondary' || v === 'ghost'
                  ? tokens.primary
                  : '#FFFFFF'
              }
            />
          )}
          {children}
        </Pressable>
      </TextColorContext.Provider>
    </TextClassContext.Provider>
  );
}
