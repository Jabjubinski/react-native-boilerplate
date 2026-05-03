# Skill: Reusable React Native Components

## Purpose
Use this skill when Codex is asked to create, refactor, or review reusable React Native UI components. The goal is not to produce pretty one-off screens. The goal is to create small, typed, testable, theme-aware components that can survive real app growth.

## Non-negotiable output standard
A component is acceptable only if it is:

- Reusable across at least two screens without copying code.
- Strongly typed with explicit public props.
- Theme/token driven, not hardcoded with random colors, spacing, font sizes, or shadows.
- Accessible by default where React Native supports it.
- Safe on small screens, large screens, dark mode, and both iOS and Android.
- Easy to delete or replace without damaging unrelated app logic.

If the requested component is too specific, split it into a reusable base component plus a thin screen-specific wrapper.

## Before editing
Codex must inspect the project before writing code.

Look for:

- Existing component folders: `components/`, `src/components/`, `ui/`, `shared/ui/`, `design-system/`.
- Existing theme/tokens: `theme.ts`, `tokens.ts`, `colors.ts`, `spacing.ts`, `typography.ts`.
- Existing styling approach: `StyleSheet`, NativeWind, Restyle, styled-components, Tamagui, React Native Paper, custom theme provider.
- Existing test setup: Jest, React Native Testing Library, Storybook, Expo Router, React Navigation.
- Existing lint/type commands in `package.json`.

Do not introduce a new UI library, animation library, icon library, or styling system unless the user explicitly requests it or the repo already uses it.

## Component creation process

### 1. Clarify the component category internally
Classify the requested component before coding:

- **Primitive:** `Text`, `Button`, `IconButton`, `Input`, `Avatar`, `Card`, `Badge`, `Divider`.
- **Composite:** `SearchBar`, `ListItem`, `EmptyState`, `TourCard`, `BookingCard`, `BottomSheetHeader`.
- **Screen section:** `HeroSection`, `BookingSummary`, `ProfileHeader`.
- **Feature wrapper:** A component that connects to navigation, API, auth, forms, or app state.

Primitives should be dependency-light and extremely stable. Feature wrappers may know about business logic, but the reusable visual component underneath must not.

### 2. Design the public API first
Before implementation, decide the props intentionally.

Good props:

```ts
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  accessibilityLabel?: string;
  testID?: string;
  onPress: () => void;
};
```

Bad props:

```ts
export type ButtonProps = {
  color?: string;
  marginTop?: number;
  makeItBig?: boolean;
  screenType?: 'home' | 'profile' | 'settings';
};
```

Do not leak random style knobs into public props. Use variants, sizes, semantic states, and controlled escape hatches.

### 3. Folder structure
Prefer this structure unless the repo already has a clear convention:

```txt
src/components/ui/Button/
  Button.tsx
  Button.styles.ts
  Button.types.ts
  Button.test.tsx
  index.ts
```

For tiny components, a single file is acceptable:

```txt
src/components/ui/Badge.tsx
```

Do not create a deep folder structure for a trivial one-file component. That is fake architecture.

### 4. Implementation rules

- Use TypeScript.
- Prefer functional components.
- Use `memo` only when there is an actual rerender concern. Do not cargo-cult it.
- Keep components controlled where appropriate: inputs, toggles, tabs, accordions.
- Keep business logic outside UI primitives.
- Use `Pressable` for press behavior unless the project uses a specific button primitive.
- Use `StyleSheet.create` unless the project already uses another style system.
- Keep animations optional and respectful of reduced motion if the project supports it.
- Do not use inline anonymous style objects for repeated styles.
- Do not hardcode English user-facing text inside reusable components unless the prop itself is the text.
- Do not use array indexes as keys in dynamic lists when stable IDs exist.
- Do not swallow errors silently.

### 5. Styling rules

All reusable components must use design tokens for:

- Color
- Spacing
- Radius
- Typography
- Shadows/elevation
- Border width
- Icon size

If the repo has no tokens, create the smallest useful token file instead of scattering magic values.

Minimal token example:

```ts
export const tokens = {
  color: {
    bg: '#FFFFFF',
    surface: '#F7F7F8',
    text: '#101114',
    mutedText: '#6B7280',
    primary: '#4F46E5',
    danger: '#DC2626',
    border: '#E5E7EB',
  },
  space: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    pill: 999,
  },
  font: {
    sm: 13,
    md: 16,
    lg: 20,
  },
} as const;
```

If the app supports themes, tokens must resolve from theme context instead of static imports.

### 6. Accessibility rules

For interactive components:

- Add `accessibilityRole` where appropriate.
- Add `accessibilityLabel` when visible text is not enough.
- Reflect disabled/loading/selected states through accessibility state.
- Preserve touch target size. Aim for at least 44x44 points.
- Do not rely on color alone to communicate state.

For text:

- Respect font scaling unless the product has a documented reason not to.
- Avoid fixed-height containers around dynamic text unless truncation is intentional.

### 7. Performance rules

- Avoid heavy calculations during render.
- Avoid unnecessary state when a value can be derived from props.
- Use `FlatList`/`SectionList` for long lists.
- Avoid large nested shadow trees on Android.
- Avoid using layout callbacks as a permanent crutch for basic layout.
- Do not add Reanimated, Skia, Lottie, or gesture libraries just to make a simple component look fancy.

### 8. Testing requirements

Add or update tests when the repo has a test setup.

Test at minimum:

- Renders required content.
- Calls callbacks.
- Handles disabled/loading states.
- Applies accessibility state/role when relevant.
- Supports main variants and sizes.

Example test shape:

```ts
it('does not call onPress when disabled', () => {
  const onPress = jest.fn();
  render(<Button label="Save" disabled onPress={onPress} />);
  fireEvent.press(screen.getByRole('button'));
  expect(onPress).not.toHaveBeenCalled();
});
```

### 9. Documentation requirements

For every reusable component, include either Storybook stories or a short usage example in the component file/folder README when the project has no Storybook.

Document:

- Purpose
- Props
- Variants
- Usage example
- Known limitations

### 10. Review checklist
Before finishing, Codex must verify:

- No hardcoded design values unless they are inside the token/theme layer.
- No business logic in primitives.
- Props are typed and minimal.
- Component works on iOS and Android.
- Component handles dark mode if the app supports it.
- Component has useful `testID` support only where tests/e2e need it.
- Imports/exports follow project conventions.
- Lint, typecheck, and tests pass where available.

## Commands
Use the actual commands from `package.json`. Common defaults:

```bash
npm run lint
npm run typecheck
npm test
```

If the project uses pnpm/yarn/bun, use that package manager consistently. Do not mix lockfiles.

## Final response format for Codex
When the task is complete, report:

1. Files changed.
2. Component API summary.
3. Validation commands run and results.
4. Risks or compromises.
5. Anything the human must review visually.

Be blunt about weak areas. Do not claim the component is reusable if it is just screen-specific code with a nicer folder name.
