import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';
import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { AppText, Button, IconButton } from './primitives';
import { useTheme } from '../theme';
import type { Space } from '../theme';

export type ScreenProps = React.PropsWithChildren<{
  scroll?: boolean;
  keyboardAware?: boolean;
  padding?: Space;
  background?: 'background' | 'surface';
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  scrollProps?: Omit<ScrollViewProps, 'style' | 'contentContainerStyle'>;
}>;

export function Screen({
  children,
  scroll = false,
  keyboardAware = false,
  padding = 'lg',
  background = 'background',
  style,
  contentStyle,
  scrollProps
}: ScreenProps) {
  const theme = useTheme();
  const container = [
    styles.screen,
    { backgroundColor: theme.color[background], padding: theme.space[padding] },
    contentStyle
  ];
  const content = scroll ? (
    <ScrollView {...scrollProps} style={[styles.screen, style]} contentContainerStyle={container}>
      {children}
    </ScrollView>
  ) : (
    <View style={[container, style]}>{children}</View>
  );

  if (!keyboardAware) return content;
  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: 'padding', android: undefined })}
      style={styles.screen}
    >
      {content}
    </KeyboardAvoidingView>
  );
}

export type StackProps = React.PropsWithChildren<{
  gap?: Space;
  align?: ViewStyle['alignItems'];
  style?: StyleProp<ViewStyle>;
}>;

export function Stack({ children, gap = 'md', align = 'stretch', style }: StackProps) {
  const theme = useTheme();
  return <View style={[{ alignItems: align, gap: theme.space[gap] }, style]}>{children}</View>;
}

export type InlineProps = React.PropsWithChildren<{
  gap?: Space;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  wrap?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export function Inline({
  children,
  gap = 'md',
  align = 'center',
  justify = 'flex-start',
  wrap = false,
  style
}: InlineProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        { alignItems: align, flexDirection: 'row', flexWrap: wrap ? 'wrap' : 'nowrap', gap: theme.space[gap], justifyContent: justify },
        style
      ]}
    >
      {children}
    </View>
  );
}

export type SectionProps = React.PropsWithChildren<{
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  gap?: Space;
  style?: StyleProp<ViewStyle>;
}>;

export function Section({ title, subtitle, action, gap = 'md', children, style }: SectionProps) {
  const theme = useTheme();
  return (
    <View style={[{ gap: theme.space[gap] }, style]}>
      {(title || subtitle || action) && (
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitle}>
            {title ? <AppText variant="subtitle">{title}</AppText> : null}
            {subtitle ? <AppText color="textMuted">{subtitle}</AppText> : null}
          </View>
          {action}
        </View>
      )}
      {children}
    </View>
  );
}

export type FooterBarProps = React.PropsWithChildren<{
  border?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export function FooterBar({ children, border = true, style }: FooterBarProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.footer,
        {
          backgroundColor: theme.color.surfaceRaised,
          borderColor: theme.color.border,
          borderTopWidth: border ? theme.borderWidth.hairline : 0,
          padding: theme.space.lg
        },
        style
      ]}
    >
      {children}
    </View>
  );
}

export type HeaderProps = {
  title: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightActions?: React.ReactNode;
  elevated?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Header({ title, subtitle, leftAction, rightActions, elevated, style }: HeaderProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: theme.color.background,
          borderBottomColor: theme.color.border,
          borderBottomWidth: elevated ? theme.borderWidth.hairline : 0,
          paddingHorizontal: theme.space.lg,
          paddingVertical: theme.space.md
        },
        elevated && theme.shadow.sm,
        style
      ]}
    >
      {leftAction}
      <View style={styles.headerTitle}>
        <AppText variant="subtitle" numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color="textMuted" numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {rightActions}
    </View>
  );
}

export type SidebarItem = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
};

export type SidebarLayoutProps = React.PropsWithChildren<{
  items: SidebarItem[];
  activeKey: string;
  onChange: (key: string) => void;
  title?: string;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  footer?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}>;

export function SidebarLayout({
  items,
  activeKey,
  onChange,
  title,
  collapsed = false,
  onToggleCollapsed,
  footer,
  children,
  style
}: SidebarLayoutProps) {
  const theme = useTheme();
  return (
    <View style={[styles.shell, { backgroundColor: theme.color.background }, style]}>
      <View
        style={[
          styles.sidebar,
          {
            backgroundColor: theme.color.surfaceRaised,
            borderColor: theme.color.border,
            padding: theme.space.md,
            width: collapsed ? 76 : 248
          }
        ]}
      >
        <View style={styles.sidebarHeader}>
          {!collapsed && title ? <AppText variant="subtitle">{title}</AppText> : null}
          {onToggleCollapsed ? (
            <IconButton
              accessibilityLabel={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              icon={<AppText>{collapsed ? '>' : '<'}</AppText>}
              onPress={onToggleCollapsed}
            />
          ) : null}
        </View>
        <View style={styles.sidebarItems}>
          {items.map((item) => {
            const selected = item.key === activeKey;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected, disabled: item.disabled }}
                disabled={item.disabled}
                key={item.key}
                onPress={() => onChange(item.key)}
                style={[
                  styles.sidebarItem,
                  {
                    backgroundColor: selected ? theme.color.surface : 'transparent',
                    borderRadius: theme.radius.md,
                    minHeight: theme.touchTarget.min,
                    opacity: item.disabled ? 0.52 : 1,
                    paddingHorizontal: theme.space.md
                  }
                ]}
              >
                {item.icon}
                {!collapsed && (
                  <>
                    <AppText variant="label" style={styles.sidebarLabel} numberOfLines={1}>
                      {item.label}
                    </AppText>
                    {item.badge ? <AppText variant="caption" color="textMuted">{item.badge}</AppText> : null}
                  </>
                )}
              </Pressable>
            );
          })}
        </View>
        {footer && !collapsed ? <View>{footer}</View> : null}
      </View>
      <View style={styles.shellContent}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  sectionHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between'
  },
  sectionTitle: {
    flex: 1,
    gap: 2
  },
  footer: {
    gap: 12
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    minHeight: 64
  },
  headerTitle: {
    flex: 1
  },
  shell: {
    flex: 1,
    flexDirection: 'row'
  },
  sidebar: {
    borderRightWidth: 1,
    gap: 16
  },
  sidebarHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48
  },
  sidebarItems: {
    flex: 1,
    gap: 4
  },
  sidebarItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12
  },
  sidebarLabel: {
    flex: 1
  },
  shellContent: {
    flex: 1
  }
});
