import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cn } from '@/src/lib/utils';
import { useHaruTheme } from '@/src/theme/tokens';
import { TextClassContext, TextColorContext } from './text';

const badgeVariants = cva(
  'flex-row items-center self-start rounded-full px-2.5 py-0.5',
  {
    variants: {
      variant: {
        default: '',
        hanko: '',
        matcha: '',
        gold: '',
        secondary: 'border',
        outline: 'border',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const badgeTextVariants = cva('font-sans-semibold text-[11px]', {
  variants: {
    variant: {
      default: '',
      hanko: '',
      matcha: '',
      gold: '',
      secondary: '',
      outline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type BadgeProps = ViewProps & VariantProps<typeof badgeVariants>;

export function Badge({
  className,
  variant = 'default',
  style,
  ...props
}: BadgeProps) {
  const { tokens } = useHaruTheme();
  const v = variant ?? 'default';

  const bgColor =
    v === 'default' || v === 'matcha'
      ? tokens.primaryTint
      : v === 'hanko'
        ? tokens.accentTint
        : v === 'gold'
          ? tokens.goldTint
          : v === 'secondary'
            ? tokens.warmSand
            : 'transparent';

  const borderColor =
    v === 'secondary' || v === 'outline' ? tokens.border : 'transparent';

  const textColor =
    v === 'default' || v === 'matcha'
      ? tokens.primary
      : v === 'hanko'
        ? tokens.accent
        : v === 'gold'
          ? tokens.gold
          : tokens.textSecondary;

  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <TextColorContext.Provider value={textColor}>
        <View
          className={cn(badgeVariants({ variant }), className)}
          style={[
            {
              backgroundColor: bgColor,
              borderColor,
              borderWidth: v === 'secondary' || v === 'outline' ? 1 : 0,
            },
            style,
          ]}
          {...props}
        />
      </TextColorContext.Provider>
    </TextClassContext.Provider>
  );
}
