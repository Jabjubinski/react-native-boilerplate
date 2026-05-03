import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import type {
  AccessibilityRole,
  ImageSourcePropType,
  PressableProps,
  StyleProp,
  TextProps,
  TextStyle,
  ViewStyle
} from 'react-native';
import { useTheme } from '../theme';
import type { Radius, Space, TextVariant } from '../theme';

export type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: 'text' | 'textMuted' | 'primary' | 'danger' | 'success' | 'warning' | 'info';
  align?: TextStyle['textAlign'];
};

export function AppText({
  variant = 'body',
  color = 'text',
  align,
  style,
  ...props
}: AppTextProps) {
  const theme = useTheme();
  return (
    <Text
      {...props}
      style={[theme.typography[variant], { color: theme.color[color], textAlign: align }, style]}
    />
  );
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  accessibilityLabel,
  style,
  textStyle,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const visual = getButtonVisual(theme, variant, disabled || loading);
  const sizing = buttonSize(theme, size);

  return (
    <Pressable
      {...props}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.row,
        sizing.container,
        visual.container,
        fullWidth && styles.fullWidth,
        pressed && !disabled && !loading && visual.pressed,
        style
      ]}
    >
      {loading ? <ActivityIndicator color={visual.text.color} /> : leftIcon}
      <AppText variant="label" style={[visual.text, textStyle]}>
        {label}
      </AppText>
      {!loading && rightIcon}
    </Pressable>
  );
}

export type IconButtonProps = Omit<ButtonProps, 'label' | 'leftIcon' | 'rightIcon' | 'textStyle'> & {
  icon: React.ReactNode;
  accessibilityLabel: string;
  shape?: 'rounded' | 'circle';
};

export function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  shape = 'rounded',
  style,
  ...props
}: IconButtonProps) {
  const theme = useTheme();
  const visual = getButtonVisual(theme, variant, Boolean(props.disabled || props.loading));
  const side = size === 'sm' ? theme.touchTarget.min : size === 'lg' ? 52 : 48;
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: props.disabled || props.loading, busy: props.loading }}
      disabled={props.disabled || props.loading}
      style={({ pressed }) => [
        styles.center,
        {
          minHeight: theme.touchTarget.min,
          minWidth: theme.touchTarget.min,
          height: side,
          width: side,
          borderRadius: shape === 'circle' ? theme.radius.pill : theme.radius.md
        },
        visual.container,
        pressed && visual.pressed,
        style
      ]}
    >
      {props.loading ? <ActivityIndicator color={visual.text.color} /> : icon}
    </Pressable>
  );
}

export type CardProps = React.PropsWithChildren<{
  variant?: 'default' | 'outlined' | 'elevated';
  padding?: Space;
  radius?: Radius;
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}>;

export function Card({
  children,
  variant = 'default',
  padding = 'lg',
  radius = 'lg',
  disabled = false,
  onPress,
  accessibilityLabel,
  style,
  testID
}: CardProps) {
  const theme = useTheme();
  const contentStyle = [
    {
      backgroundColor: theme.color.surfaceRaised,
      borderRadius: theme.radius[radius],
      padding: theme.space[padding],
      opacity: disabled ? 0.62 : 1
    },
    variant !== 'default' && {
      borderColor: theme.color.border,
      borderWidth: theme.borderWidth.hairline
    },
    variant === 'elevated' && theme.shadow.sm,
    style
  ];

  if (!onPress) {
    return (
      <View testID={testID} style={contentStyle}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [contentStyle, pressed && { opacity: 0.82 }]}
    >
      {children}
    </Pressable>
  );
}

export type BadgeProps = {
  label: string;
  tone?: 'neutral' | 'primary' | 'danger' | 'warning' | 'success' | 'info';
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
};

export function Badge({ label, tone = 'neutral', size = 'md', style }: BadgeProps) {
  const theme = useTheme();
  const color = tone === 'neutral' ? theme.color.textMuted : theme.color[tone];
  return (
    <View
      style={[
        styles.badge,
        {
          borderColor: color,
          borderRadius: theme.radius.pill,
          paddingHorizontal: size === 'sm' ? theme.space.sm : theme.space.md,
          paddingVertical: size === 'sm' ? theme.space.xxs : theme.space.xs
        },
        style
      ]}
    >
      <AppText variant="caption" style={{ color, fontWeight: theme.fontWeight.semibold }}>
        {label}
      </AppText>
    </View>
  );
}

export type DividerProps = {
  inset?: Space;
  vertical?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Divider({ inset = 'none', vertical = false, style }: DividerProps) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="none"
      style={[
        {
          backgroundColor: theme.color.border,
          marginHorizontal: vertical ? 0 : theme.space[inset],
          marginVertical: vertical ? theme.space[inset] : 0
        },
        vertical ? { width: theme.borderWidth.hairline } : { height: theme.borderWidth.hairline },
        style
      ]}
    />
  );
}

export type AvatarProps = {
  source?: ImageSourcePropType;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function Avatar({ source, initials, size = 'md', accessibilityLabel, style }: AvatarProps) {
  const theme = useTheme();
  const side = { sm: 32, md: 40, lg: 56, xl: 72 }[size];
  const radius = side / 2;
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={source ? 'image' : undefined}
      style={[
        styles.center,
        {
          width: side,
          height: side,
          borderRadius: radius,
          backgroundColor: theme.color.surface,
          overflow: 'hidden'
        },
        style
      ]}
    >
      {source ? (
        <Image source={source} style={{ width: side, height: side }} />
      ) : (
        <AppText variant="label" color="textMuted">
          {initials}
        </AppText>
      )}
    </View>
  );
}

function getButtonVisual(theme: ReturnType<typeof useTheme>, variant: ButtonVariant, inactive: boolean) {
  const base = {
    primary: {
      container: { backgroundColor: theme.color.primary, borderColor: theme.color.primary },
      text: { color: theme.color.primaryText },
      pressed: { backgroundColor: theme.color.primaryPressed }
    },
    secondary: {
      container: { backgroundColor: theme.color.surface, borderColor: theme.color.surface },
      text: { color: theme.color.text },
      pressed: { backgroundColor: theme.color.border }
    },
    outline: {
      container: { backgroundColor: 'transparent', borderColor: theme.color.border },
      text: { color: theme.color.text },
      pressed: { backgroundColor: theme.color.surface }
    },
    ghost: {
      container: { backgroundColor: 'transparent', borderColor: 'transparent' },
      text: { color: theme.color.text },
      pressed: { backgroundColor: theme.color.surface }
    },
    danger: {
      container: { backgroundColor: theme.color.danger, borderColor: theme.color.danger },
      text: { color: theme.color.primaryText },
      pressed: { opacity: 0.84 }
    }
  } satisfies Record<ButtonVariant, { container: ViewStyle; text: TextStyle; pressed: ViewStyle }>;

  if (!inactive) {
    return base[variant];
  }

  return {
    container: {
      ...base[variant].container,
      backgroundColor: theme.color.disabled,
      borderColor: theme.color.disabled
    },
    text: { color: theme.color.disabledText },
    pressed: {}
  };
}

function buttonSize(theme: ReturnType<typeof useTheme>, size: ButtonSize) {
  return {
    sm: {
      container: {
        minHeight: theme.touchTarget.min,
        paddingHorizontal: theme.space.md,
        paddingVertical: theme.space.xs,
        borderRadius: theme.radius.md
      }
    },
    md: {
      container: {
        minHeight: 48,
        paddingHorizontal: theme.space.lg,
        paddingVertical: theme.space.sm,
        borderRadius: theme.radius.lg
      }
    },
    lg: {
      container: {
        minHeight: 56,
        paddingHorizontal: theme.space.xl,
        paddingVertical: theme.space.md,
        borderRadius: theme.radius.lg
      }
    }
  }[size];
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center'
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  fullWidth: {
    alignSelf: 'stretch'
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1
  }
});
