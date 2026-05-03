import React from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { AppText, Button, IconButton } from './primitives';
import { useTheme } from '../theme';

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function EmptyState({ title, description, icon, actionLabel, onAction, style }: EmptyStateProps) {
  const theme = useTheme();
  return (
    <View style={[styles.centerState, { gap: theme.space.md, padding: theme.space.xl }, style]}>
      {icon}
      <View style={styles.stateText}>
        <AppText variant="subtitle" align="center">
          {title}
        </AppText>
        {description ? (
          <AppText color="textMuted" align="center">
            {description}
          </AppText>
        ) : null}
      </View>
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

export type BannerProps = {
  title: string;
  message?: string;
  tone?: 'info' | 'success' | 'warning' | 'danger';
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Banner({ title, message, tone = 'info', actionLabel, onAction, style }: BannerProps) {
  const theme = useTheme();
  const color = theme.color[tone];
  return (
    <View
      accessibilityRole="summary"
      style={[
        styles.banner,
        {
          backgroundColor: theme.color.surface,
          borderColor: color,
          borderRadius: theme.radius.lg,
          padding: theme.space.md
        },
        style
      ]}
    >
      <View style={styles.bannerText}>
        <AppText variant="bodyStrong" style={{ color }}>
          {title}
        </AppText>
        {message ? <AppText color="textMuted">{message}</AppText> : null}
      </View>
      {actionLabel && onAction ? <Button label={actionLabel} size="sm" variant="outline" onPress={onAction} /> : null}
    </View>
  );
}

export type LoadingStateProps = {
  label?: string;
  style?: StyleProp<ViewStyle>;
};

export function LoadingState({ label, style }: LoadingStateProps) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="progressbar"
      style={[styles.centerState, { gap: theme.space.md, padding: theme.space.xl }, style]}
    >
      <ActivityIndicator color={theme.color.primary} />
      {label ? <AppText color="textMuted">{label}</AppText> : null}
    </View>
  );
}

export type ModalSheetProps = React.PropsWithChildren<{
  visible: boolean;
  title?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  closeAccessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}>;

export function ModalSheet({
  visible,
  title,
  onClose,
  footer,
  closeAccessibilityLabel = 'Close',
  children,
  style
}: ModalSheetProps) {
  const theme = useTheme();
  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
      <Pressable
        accessibilityLabel={closeAccessibilityLabel}
        accessibilityRole="button"
        onPress={onClose}
        style={[styles.overlay, { backgroundColor: theme.color.overlay }]}
      />
      <View
        accessibilityRole="summary"
        style={[
          styles.sheet,
          {
            backgroundColor: theme.color.surfaceRaised,
            borderTopLeftRadius: theme.radius.xl,
            borderTopRightRadius: theme.radius.xl,
            padding: theme.space.lg
          },
          theme.shadow.md,
          style
        ]}
      >
        <View style={styles.sheetHeader}>
          {title ? <AppText variant="subtitle">{title}</AppText> : <View />}
          <IconButton
            accessibilityLabel={closeAccessibilityLabel}
            icon={<AppText variant="title">x</AppText>}
            onPress={onClose}
          />
        </View>
        <View style={styles.sheetBody}>{children}</View>
        {footer ? <View style={styles.sheetFooter}>{footer}</View> : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centerState: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  stateText: {
    gap: 4,
    maxWidth: 360
  },
  banner: {
    alignItems: 'center',
    borderLeftWidth: 4,
    flexDirection: 'row',
    gap: 12
  },
  bannerText: {
    flex: 1,
    gap: 2
  },
  overlay: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0
  },
  sheet: {
    bottom: 0,
    left: 0,
    maxHeight: '88%',
    position: 'absolute',
    right: 0
  },
  sheetHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  sheetBody: {
    gap: 12
  },
  sheetFooter: {
    gap: 12,
    paddingTop: 16
  }
});
