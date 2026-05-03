import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { AppText, Badge } from './primitives';
import { useTheme } from '../theme';

export type ListItemProps = {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  selected,
  disabled,
  onPress,
  style
}: ListItemProps) {
  const theme = useTheme();
  const content = [
    styles.listItem,
    {
      backgroundColor: selected ? theme.color.surface : 'transparent',
      borderRadius: theme.radius.lg,
      minHeight: 56,
      opacity: disabled ? 0.52 : 1,
      paddingHorizontal: theme.space.md,
      paddingVertical: theme.space.sm
    },
    style
  ];

  const body = (
    <>
      {leading}
      <View style={styles.menuText}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color="textMuted" numberOfLines={2}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {trailing}
    </>
  );

  if (!onPress) {
    return <View style={content}>{body}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [content, pressed && { backgroundColor: theme.color.surface }]}
    >
      {body}
    </Pressable>
  );
}

export type MenuItemData = {
  key: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
  destructive?: boolean;
};

export type MenuItemProps = MenuItemData & {
  selected?: boolean;
  onPress: (key: string) => void;
  trailing?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function MenuItem({
  key: itemKey,
  label,
  description,
  icon,
  badge,
  disabled,
  destructive,
  selected,
  onPress,
  trailing,
  style
}: MenuItemProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="menuitem"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => onPress(itemKey)}
      style={({ pressed }) => [
        styles.menuItem,
        {
          backgroundColor: selected || pressed ? theme.color.surface : 'transparent',
          borderRadius: theme.radius.lg,
          minHeight: theme.touchTarget.min,
          opacity: disabled ? 0.5 : 1,
          padding: theme.space.md
        },
        style
      ]}
    >
      {icon}
      <View style={styles.menuText}>
        <AppText variant="bodyStrong" color={destructive ? 'danger' : 'text'}>
          {label}
        </AppText>
        {description ? (
          <AppText variant="caption" color="textMuted" numberOfLines={2}>
            {description}
          </AppText>
        ) : null}
      </View>
      {badge ? <Badge label={badge} size="sm" tone={destructive ? 'danger' : 'neutral'} /> : trailing}
    </Pressable>
  );
}

export type MenuListProps = {
  items: MenuItemData[];
  selectedKey?: string;
  onChange: (key: string) => void;
  style?: StyleProp<ViewStyle>;
};

export function MenuList({ items, selectedKey, onChange, style }: MenuListProps) {
  return (
    <View accessibilityRole="menu" style={[styles.menuList, style]}>
      {items.map((item) => (
        <MenuItem
          {...item}
          key={item.key}
          onPress={onChange}
          selected={item.key === selectedKey}
        />
      ))}
    </View>
  );
}

export type TabItem = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
};

export type TabsProps = {
  tabs: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  variant?: 'underline' | 'pills';
  style?: StyleProp<ViewStyle>;
};

export function Tabs({ tabs, activeKey, onChange, variant = 'underline', style }: TabsProps) {
  const theme = useTheme();
  return (
    <View accessibilityRole="tablist" style={[styles.tabs, style]}>
      {tabs.map((tab) => {
        const selected = tab.key === activeKey;
        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={[
              styles.tab,
              {
                borderBottomColor: variant === 'underline' && selected ? theme.color.primary : 'transparent',
                borderBottomWidth: variant === 'underline' ? theme.borderWidth.md : 0,
                backgroundColor: variant === 'pills' && selected ? theme.color.surface : 'transparent',
                borderRadius: variant === 'pills' ? theme.radius.pill : 0,
                minHeight: theme.touchTarget.min,
                paddingHorizontal: theme.space.md
              }
            ]}
          >
            {tab.icon}
            <AppText variant="label" color={selected ? 'primary' : 'textMuted'}>
              {tab.label}
            </AppText>
            {tab.badge ? <Badge label={tab.badge} size="sm" tone={selected ? 'primary' : 'neutral'} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

export type BottomNavProps = {
  items: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  style?: StyleProp<ViewStyle>;
};

export function BottomNav({ items, activeKey, onChange, style }: BottomNavProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.bottomNav,
        {
          backgroundColor: theme.color.surfaceRaised,
          borderColor: theme.color.border,
          minHeight: 64,
          paddingHorizontal: theme.space.sm
        },
        style
      ]}
    >
      {items.map((item) => {
        const selected = item.key === activeKey;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={item.key}
            onPress={() => onChange(item.key)}
            style={styles.bottomNavItem}
          >
            {item.icon}
            <AppText variant="caption" color={selected ? 'primary' : 'textMuted'} numberOfLines={1}>
              {item.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menuList: {
    gap: 4
  },
  listItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12
  },
  menuItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12
  },
  menuText: {
    flex: 1,
    gap: 2
  },
  tabs: {
    flexDirection: 'row',
    gap: 4
  },
  tab: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center'
  },
  bottomNav: {
    alignItems: 'center',
    borderTopWidth: 1,
    flexDirection: 'row'
  },
  bottomNavItem: {
    alignItems: 'center',
    flex: 1,
    gap: 2,
    justifyContent: 'center',
    minHeight: 56
  }
});
