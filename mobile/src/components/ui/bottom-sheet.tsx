import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import * as React from 'react';
import { View } from 'react-native';
import { useHaruTheme } from '@/src/theme/tokens';
import { Text } from './text';

export interface HaruBottomSheetProps {
  title?: string;
  subtitle?: string;
  snapPoints?: (string | number)[];
  onDismiss?: () => void;
  children: React.ReactNode;
}

export const HaruBottomSheet = React.forwardRef<
  BottomSheetModal,
  HaruBottomSheetProps
>(({ title, subtitle, snapPoints = ['55%', '85%'], onDismiss, children }, ref) => {
  const { tokens } = useHaruTheme();

  const renderBackdrop = React.useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      onDismiss={onDismiss}
      backdropComponent={renderBackdrop}
      backgroundStyle={{
        backgroundColor: tokens.card,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        borderTopWidth: 1,
        borderColor: tokens.border,
      }}
      handleIndicatorStyle={{
        backgroundColor: tokens.border,
        width: 44,
        height: 5,
      }}
    >
      <BottomSheetScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
      >
        {(title || subtitle) && (
          <View
            className="mb-4 pb-3"
            style={{ borderBottomWidth: 1, borderBottomColor: tokens.border }}
          >
            {title && <Text variant="h3">{title}</Text>}
            {subtitle && (
              <Text variant="muted" className="mt-0.5 text-xs">
                {subtitle}
              </Text>
            )}
          </View>
        )}
        {children}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

HaruBottomSheet.displayName = 'HaruBottomSheet';
