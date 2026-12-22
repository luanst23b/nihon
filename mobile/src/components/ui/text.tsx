import * as Slot from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { cn } from '@/src/lib/utils';
import { useHaruTheme } from '@/src/theme/tokens';

export const TextClassContext = React.createContext<string | undefined>(
  undefined,
);

export const TextColorContext = React.createContext<string | undefined>(
  undefined,
);

const textVariants = cva('font-sans text-base', {
  variants: {
    variant: {
      default: 'font-sans text-base',
      h1: 'font-sans-bold text-3xl tracking-tight',
      h2: 'font-sans-bold text-2xl tracking-tight',
      h3: 'font-sans-semibold text-lg',
      lead: 'font-sans text-base leading-relaxed',
      muted: 'font-sans text-sm',
      small: 'font-sans-medium text-xs',
      jp: 'font-jp text-lg',
      kanji: 'font-jp-bold text-5xl',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const EXPLICIT_TEXT_COLOR_RE =
  /\btext-(white|black|primary|accent|destructive|secondary-foreground|muted-foreground|foreground|card-foreground|matcha|hanko|gold|emerald|rose|amber|slate|stone|zinc|neutral|\[)/;

export type TextProps = RNTextProps &
  VariantProps<typeof textVariants> & {
    asChild?: boolean;
  };

export function Text({
  className,
  variant,
  asChild = false,
  style,
  ...props
}: TextProps) {
  const { tokens } = useHaruTheme();
  const textClass = React.useContext(TextClassContext);
  const contextColor = React.useContext(TextColorContext);
  const Component = asChild ? Slot.Text : RNText;

  const isMutedVariant =
    variant === 'lead' || variant === 'muted' || variant === 'small';
  const hasExplicitColorClass = Boolean(
    className && EXPLICIT_TEXT_COLOR_RE.test(className),
  );

  const fallbackColor = hasExplicitColorClass
    ? undefined
    : contextColor ?? (isMutedVariant ? tokens.textSecondary : tokens.textPrimary);

  return (
    <Component
      className={cn(textVariants({ variant }), textClass, className)}
      style={[fallbackColor ? { color: fallbackColor } : undefined, style]}
      {...props}
    />
  );
}
