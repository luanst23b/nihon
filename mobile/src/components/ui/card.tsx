import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cn } from '@/src/lib/utils';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import { Text, TextClassContext, type TextProps } from './text';

export function Card({ className, style, ...props }: ViewProps) {
  const { tokens, isDark } = useHaruTheme();
  const hasCustomBg = Boolean(className && /\bbg-/.test(className));
  const hasCustomBorder = Boolean(
    className && /\bborder-(?!border\b)/.test(className),
  );

  return (
    <View
      className={cn('rounded-[18px] border', className)}
      style={[
        {
          backgroundColor: hasCustomBg ? undefined : tokens.card,
          borderColor: hasCustomBorder ? undefined : tokens.border,
          borderWidth: 1,
          borderRadius: 18,
          ...(isDark ? {} : HARU_CARD_SHADOW),
        },
        style,
      ]}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ViewProps) {
  return (
    <View className={cn('flex-col gap-1 p-4 pb-2', className)} {...props} />
  );
}

export function CardTitle({ className, ...props }: TextProps) {
  return (
    <Text
      variant="h3"
      className={cn('font-sans-bold text-base', className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: TextProps) {
  return (
    <Text
      variant="muted"
      className={cn('text-xs leading-relaxed', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ViewProps) {
  return (
    <TextClassContext.Provider value="text-card-foreground">
      <View className={cn('p-4 pt-1', className)} {...props} />
    </TextClassContext.Provider>
  );
}

export function CardFooter({ className, ...props }: ViewProps) {
  return (
    <View
      className={cn('flex-row items-center gap-2 p-4 pt-0', className)}
      {...props}
    />
  );
}
