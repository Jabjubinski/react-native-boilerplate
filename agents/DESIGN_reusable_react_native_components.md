# Design Guide: Reusable React Native Components

## Purpose
This guide defines how reusable React Native components should look, behave, and scale across an app. It is written for Codex and human reviewers. It should prevent the common failure mode where an app gets a pile of inconsistent, impossible-to-maintain UI fragments.

## Design principle
Reusable components are not decorations. They are product infrastructure.

A good component system makes screens faster to build, easier to change, and harder to visually break. A bad component system creates fake consistency while hiding hundreds of one-off exceptions.

## Component hierarchy

### 1. Tokens
Tokens are raw design decisions.

Examples:

- Color values
- Spacing scale
- Radius scale
- Font sizes
- Font weights
- Shadows/elevation
- Border widths
- Motion durations

Tokens must be boring, stable, and named by meaning or scale, not by one screen.

Good:

```ts
space.md
color.surface
color.textMuted
radius.lg
```

Bad:

```ts
homeCardBlue
profileMargin
bigRadiusForBookingPage
```

### 2. Theme
Theme maps tokens to current context.

Examples:

- Light mode
- Dark mode
- Brand theme
- High contrast mode

Do not let components import random color constants if the app supports theming.

### 3. Primitives
Primitives are the foundation.

Examples:

- `AppText`
- `Button`
- `IconButton`
- `TextInput`
- `Card`
- `Badge`
- `Avatar`
- `Divider`

Primitives should have limited variants. If a primitive needs twenty variants, the design system is probably confused.

### 4. Composites
Composites combine primitives into useful UI pieces.

Examples:

- `ListItem`
- `SearchBar`
- `BookingCard`
- `TourCard`
- `EmptyState`
- `ProfileHeader`

Composites can be more opinionated, but they should still avoid direct API calls, navigation, and global state unless explicitly designed as feature components.

### 5. Screen-specific components
Screen-specific components can be ugly if necessary, but the ugliness must stay contained. Do not pollute primitives with screen-specific props to make one screen easier.

## Visual system

### Spacing
Use a spacing scale. Do not invent new pixel values during implementation.

Suggested scale:

```ts
space: {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
}
```

Rules:

- Prefer fewer spacing values.
- Use padding inside components and gap/margin outside components.
- Avoid component props like `marginTop`, `mb`, `pl` unless the project has intentionally adopted utility-style layout props.

### Radius
Use radius by component personality, not random size.

Suggested scale:

```ts
radius: {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 999,
}
```

Rules:

- Buttons usually use `md`, `lg`, or `pill`.
- Cards usually use `lg` or `xl`.
- Inputs should visually align with buttons.

### Typography
Create semantic text variants.

Suggested variants:

```ts
TextVariant =
  | 'display'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'bodyStrong'
  | 'caption'
  | 'label';
```

Rules:

- Do not style text manually on every screen.
- Do not use font size as the variant name in product code.
- Avoid all-caps labels unless spacing and accessibility are handled.
- Test with long Georgian and English text if the app is bilingual.

### Color
Use semantic colors.

Suggested semantic groups:

```ts
color: {
  background,
  surface,
  surfaceRaised,
  text,
  textMuted,
  border,
  primary,
  primaryText,
  danger,
  warning,
  success,
  info,
  overlay,
}
```

Rules:

- Do not use color alone for errors or selection.
- Do not hardcode opacity into random components.
- Make disabled states visibly disabled but still readable.
- Keep contrast high enough for real mobile use outdoors.

### Shadows and elevation
Use shadows sparingly. Mobile UIs with too many shadows look cheap and often perform worse on Android.

Suggested levels:

```ts
shadow: {
  none,
  sm,
  md,
}
```

Rules:

- Prefer borders and background contrast before shadows.
- Never create five different card shadows.
- Test Android elevation separately from iOS shadow props.

## Component API design

### Use variants instead of arbitrary style props
Good:

```tsx
<Button variant="primary" size="lg" />
```

Bad:

```tsx
<Button backgroundColor="#715AFF" padding={19} borderRadius={13} />
```

Arbitrary styling props make components look reusable while destroying consistency.

### Allow controlled escape hatches carefully
Accept `style` only for layout-level overrides when necessary. Do not rely on it for core visuals.

Acceptable:

```tsx
<Card style={styles.container} />
```

Risky:

```tsx
<Button style={{ backgroundColor: 'red', height: 71 }} />
```

If users constantly need `style`, the component API is wrong.

### Separate layout from appearance
A button should not own the screen margin around it. A card should not know where it sits on a screen.

Bad:

```tsx
<Button mt={32} screen="checkout" />
```

Good:

```tsx
<View style={styles.footer}>
  <Button label="Continue" />
</View>
```

## React Native-specific design rules

### Touch targets
Interactive targets should be large enough for thumbs. Do not make tiny pressable text unless it is inside a larger pressable area.

### Safe areas
Reusable screen containers should respect safe areas. Primitive components should not apply safe-area padding themselves.

### Keyboard
Inputs and forms must not get hidden behind the keyboard. Component docs should state whether keyboard handling belongs to the component or the screen.

### Platform differences
Do not pretend iOS and Android render identically.

Check:

- Font rendering
- Shadows/elevation
- TextInput behavior
- Press feedback
- Status bar/safe area
- Keyboard behavior

### Responsiveness
Do not design only for one phone size.

Components should handle:

- Narrow devices
- Large phones
- Tablets, if the app supports them
- Long text
- Font scaling

## State design
Every interactive component must define states deliberately.

Common states:

- Default
- Pressed
- Focused
- Disabled
- Loading
- Error
- Selected
- Empty

Do not add state visuals casually. Every state must communicate something the user needs.

## Icons and illustrations

- Use the existing icon set.
- Do not mix multiple icon libraries unless the project already does.
- Icons should align optically with text, not just mathematically.
- Decorative illustrations should be optional and not required for layout stability.

## Animation
Animations should support usability, not distract from weak UI.

Acceptable animation uses:

- Press feedback
- Expand/collapse
- Loading transition
- Success confirmation
- Small mascot motion when it does not block interaction

Avoid:

- Complex animation in primitive components
- Motion that fires constantly
- Animation that makes state unclear
- Adding heavy dependencies for trivial motion

## Naming rules

Good component names:

- `Button`
- `AppText`
- `Card`
- `BookingCard`
- `TourCard`
- `EmptyState`
- `GuideMascotBubble`

Bad component names:

- `CoolCard`
- `NewButton`
- `TestComponent`
- `MainThing`
- `ReusableCard2`

Names must describe role, not appearance hype.

## Acceptance checklist
A reusable component is ready only when:

- It uses tokens/theme.
- It has a typed public API.
- It supports the required states.
- It does not contain screen-specific business logic.
- It handles long content without breaking layout.
- It has accessible labels/roles/states where needed.
- It works on iOS and Android.
- It has tests or stories if the repo supports them.
- Its docs show at least one realistic usage example.

## Brutal review questions
Ask these before accepting a component:

1. Would another developer understand this API without asking the original author?
2. Can this be used on a second screen without hacks?
3. Are we hiding a one-off screen design inside a fake reusable component?
4. Did we add props because the design system is missing a real decision?
5. Would this survive dark mode, localization, and bigger text?
6. Is this component simpler than just writing the JSX directly?
7. Are we introducing a dependency because the UI actually needs it, or because we got lazy?

If the answer is bad, fix the component. Do not document bad architecture as a limitation unless there is no time and the compromise is explicitly called out.
