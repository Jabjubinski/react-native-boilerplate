import React, { useMemo, useState } from 'react';
import {
  LayoutChangeEvent,
  PanResponder,
  Pressable,
  StyleSheet,
  Switch,
  TextInput,
  View
} from 'react-native';
import type {
  KeyboardTypeOptions,
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewStyle
} from 'react-native';
import { AppText, Button } from './primitives';
import { useTheme } from '../theme';

type FieldBaseProps = {
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export type TextFieldProps = FieldBaseProps &
  Omit<TextInputProps, 'style'> & {
    leftSlot?: React.ReactNode;
    rightSlot?: React.ReactNode;
    inputStyle?: StyleProp<TextStyle>;
  };

export function TextField({
  label,
  helperText,
  errorText,
  required,
  leftSlot,
  rightSlot,
  editable = true,
  inputStyle,
  style,
  testID,
  ...props
}: TextFieldProps) {
  const theme = useTheme();
  const hasError = Boolean(errorText);
  return (
    <View style={[styles.field, style]} testID={testID}>
      <FieldLabel label={label} required={required} />
      <View
        style={[
          styles.inputFrame,
          {
            backgroundColor: editable ? theme.color.surfaceRaised : theme.color.disabled,
            borderColor: hasError ? theme.color.danger : theme.color.border,
            borderRadius: theme.radius.lg,
            minHeight: 48,
            paddingHorizontal: theme.space.md
          }
        ]}
      >
        {leftSlot}
        <TextInput
          {...props}
          editable={editable}
          placeholderTextColor={theme.color.textMuted}
          style={[
            styles.input,
            theme.typography.body,
            { color: editable ? theme.color.text : theme.color.disabledText },
            inputStyle
          ]}
        />
        {rightSlot}
      </View>
      <FieldMessage errorText={errorText} helperText={helperText} />
    </View>
  );
}

export type DateFieldProps = FieldBaseProps & {
  value?: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  disabled?: boolean;
  locale?: string;
};

export function DateField({
  value,
  onChange,
  placeholder = 'YYYY-MM-DD',
  minimumDate,
  maximumDate,
  disabled,
  locale = 'en-US',
  errorText,
  ...field
}: DateFieldProps) {
  const [rawValue, setRawValue] = useState(value ? toDateInputValue(value) : '');
  const dateError = useMemo(() => {
    if (!rawValue) return undefined;
    const parsed = parseDateInput(rawValue);
    if (!parsed) return 'Use YYYY-MM-DD';
    if (minimumDate && parsed < startOfDay(minimumDate)) return `After ${toDateInputValue(minimumDate)}`;
    if (maximumDate && parsed > startOfDay(maximumDate)) return `Before ${toDateInputValue(maximumDate)}`;
    return undefined;
  }, [maximumDate, minimumDate, rawValue]);

  return (
    <TextField
      {...field}
      editable={!disabled}
      errorText={errorText ?? dateError}
      helperText={field.helperText ?? (value ? value.toLocaleDateString(locale) : undefined)}
      keyboardType="numbers-and-punctuation"
      onBlur={() => {
        const parsed = parseDateInput(rawValue);
        onChange(parsed && !dateError ? parsed : null);
      }}
      onChangeText={setRawValue}
      placeholder={placeholder}
      value={rawValue}
    />
  );
}

export type SearchBarProps = Omit<TextFieldProps, 'label' | 'multiline'> & {
  onClear?: () => void;
};

export function SearchBar({ value, onClear, placeholder = 'Search', rightSlot, ...props }: SearchBarProps) {
  const showClear = Boolean(value && onClear);
  return (
    <TextField
      {...props}
      accessibilityRole="search"
      placeholder={placeholder}
      returnKeyType="search"
      rightSlot={
        showClear ? (
          <Button label="Clear" size="sm" variant="ghost" onPress={onClear} />
        ) : (
          rightSlot
        )
      }
      value={value}
    />
  );
}

export type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  helperText?: string;
  errorText?: string;
  style?: StyleProp<ViewStyle>;
};

export function Checkbox({ label, checked, onChange, disabled, helperText, errorText, style }: CheckboxProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={[styles.choiceRow, { opacity: disabled ? 0.58 : 1 }, style]}
    >
      <View
        style={[
          styles.checkBox,
          {
            backgroundColor: checked ? theme.color.primary : theme.color.surfaceRaised,
            borderColor: errorText ? theme.color.danger : checked ? theme.color.primary : theme.color.border,
            borderRadius: theme.radius.sm
          }
        ]}
      >
        {checked ? <AppText variant="label" style={{ color: theme.color.primaryText }}>✓</AppText> : null}
      </View>
      <View style={styles.choiceText}>
        <AppText variant="bodyStrong">{label}</AppText>
        <FieldMessage helperText={helperText} errorText={errorText} />
      </View>
    </Pressable>
  );
}

export type RadioOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type RadioGroupProps = FieldBaseProps & {
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
};

export function RadioGroup({ label, required, options, value, onChange, errorText, helperText, style }: RadioGroupProps) {
  const theme = useTheme();
  return (
    <View accessibilityRole="radiogroup" style={[styles.field, style]}>
      <FieldLabel label={label} required={required} />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, disabled: option.disabled }}
            disabled={option.disabled}
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.choiceRow, { opacity: option.disabled ? 0.58 : 1 }]}
          >
            <View
              style={[
                styles.radioOuter,
                { borderColor: selected ? theme.color.primary : theme.color.border }
              ]}
            >
              {selected ? <View style={[styles.radioInner, { backgroundColor: theme.color.primary }]} /> : null}
            </View>
            <AppText>{option.label}</AppText>
          </Pressable>
        );
      })}
      <FieldMessage helperText={helperText} errorText={errorText} />
    </View>
  );
}

export type ToggleFieldProps = FieldBaseProps & {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
};

export function ToggleField({ label, value, onChange, disabled, helperText, errorText, style }: ToggleFieldProps) {
  const theme = useTheme();
  return (
    <View style={[styles.switchRow, style]}>
      <View style={styles.choiceText}>
        <AppText variant="bodyStrong">{label}</AppText>
        <FieldMessage helperText={helperText} errorText={errorText} />
      </View>
      <Switch
        accessibilityLabel={label}
        disabled={disabled}
        onValueChange={onChange}
        thumbColor={theme.color.surfaceRaised}
        trackColor={{ false: theme.color.border, true: theme.color.primary }}
        value={value}
      />
    </View>
  );
}

export type SegmentedOption = {
  label: string;
  value: string;
};

export type SegmentedControlProps = FieldBaseProps & {
  value: string;
  options: SegmentedOption[];
  onChange: (value: string) => void;
};

export function SegmentedControl({ value, options, onChange, label, required, style }: SegmentedControlProps) {
  const theme = useTheme();
  return (
    <View style={[styles.field, style]}>
      <FieldLabel label={label} required={required} />
      <View
        style={[
          styles.segmentFrame,
          { backgroundColor: theme.color.surface, borderRadius: theme.radius.lg, padding: theme.space.xs }
        ]}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              key={option.value}
              onPress={() => onChange(option.value)}
              style={[
                styles.segment,
                {
                  backgroundColor: selected ? theme.color.surfaceRaised : 'transparent',
                  borderRadius: theme.radius.md
                },
                selected && theme.shadow.sm
              ]}
            >
              <AppText variant="label" color={selected ? 'text' : 'textMuted'}>
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export type SliderFieldProps = FieldBaseProps & {
  value: number;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  formatValue?: (value: number) => string;
};

export function SliderField({
  value,
  minimumValue = 0,
  maximumValue = 100,
  step = 1,
  onChange,
  disabled,
  formatValue = String,
  label,
  required,
  helperText,
  errorText,
  style
}: SliderFieldProps) {
  const theme = useTheme();
  const [width, setWidth] = useState(1);
  const percent = Math.max(0, Math.min(1, (value - minimumValue) / (maximumValue - minimumValue)));
  const updateFromX = (x: number) => {
    if (disabled) return;
    const raw = minimumValue + (Math.max(0, Math.min(width, x)) / width) * (maximumValue - minimumValue);
    const stepped = Math.round(raw / step) * step;
    onChange(Math.max(minimumValue, Math.min(maximumValue, stepped)));
  };
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: () => !disabled,
        onStartShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: (event) => updateFromX(event.nativeEvent.locationX),
        onPanResponderMove: (event) => updateFromX(event.nativeEvent.locationX)
      }),
    [disabled, maximumValue, minimumValue, step, width]
  );

  return (
    <View style={[styles.field, style]}>
      <View style={styles.sliderHeader}>
        <FieldLabel label={label} required={required} />
        <AppText variant="label" color="textMuted">
          {formatValue(value)}
        </AppText>
      </View>
      <View
        {...panResponder.panHandlers}
        accessibilityRole="adjustable"
        accessibilityState={{ disabled }}
        accessibilityValue={{ min: minimumValue, max: maximumValue, now: value, text: formatValue(value) }}
        onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
        style={[styles.sliderTrack, { backgroundColor: theme.color.border, opacity: disabled ? 0.58 : 1 }]}
      >
        <View
          style={[
            styles.sliderFill,
            { backgroundColor: theme.color.primary, width: `${percent * 100}%` }
          ]}
        />
        <View
          style={[
            styles.sliderThumb,
            {
              backgroundColor: theme.color.surfaceRaised,
              borderColor: theme.color.primary,
              left: `${percent * 100}%`
            }
          ]}
        />
      </View>
      <FieldMessage helperText={helperText} errorText={errorText} />
    </View>
  );
}

function FieldLabel({ label, required }: { label?: string; required?: boolean }) {
  if (!label) return null;
  return (
    <AppText variant="label">
      {label}
      {required ? <AppText color="danger"> *</AppText> : null}
    </AppText>
  );
}

function FieldMessage({ helperText, errorText }: { helperText?: string; errorText?: string }) {
  if (!helperText && !errorText) return null;
  return (
    <AppText variant="caption" color={errorText ? 'danger' : 'textMuted'}>
      {errorText ?? helperText}
    </AppText>
  );
}

function parseDateInput(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : startOfDay(date);
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const styles = StyleSheet.create({
  field: {
    gap: 6
  },
  inputFrame: {
    alignItems: 'center',
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8
  },
  input: {
    flex: 1,
    minHeight: 44,
    padding: 0
  },
  choiceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    minHeight: 44
  },
  choiceText: {
    flex: 1,
    gap: 2
  },
  checkBox: {
    alignItems: 'center',
    borderWidth: 1,
    height: 24,
    justifyContent: 'center',
    width: 24
  },
  radioOuter: {
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    width: 20
  },
  radioInner: {
    borderRadius: 5,
    height: 10,
    width: 10
  },
  switchRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    minHeight: 48
  },
  segmentFrame: {
    flexDirection: 'row',
    gap: 4
  },
  segment: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 8
  },
  sliderHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  sliderTrack: {
    borderRadius: 999,
    height: 8,
    justifyContent: 'center'
  },
  sliderFill: {
    borderRadius: 999,
    height: 8
  },
  sliderThumb: {
    borderRadius: 12,
    borderWidth: 2,
    height: 24,
    marginLeft: -12,
    position: 'absolute',
    width: 24
  }
});
