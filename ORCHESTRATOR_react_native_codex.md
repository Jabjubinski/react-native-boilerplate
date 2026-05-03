# Orchestrator: React Native Component Workflows for Codex

## Purpose
This orchestrator tells Codex how to break down React Native component work into safe, reviewable steps. Use it for creating or refactoring reusable UI components, design-system primitives, component libraries, and feature-level UI sections.

The orchestrator's job is to prevent chaotic agent behavior: random files, random props, random styling, missing tests, and fake completion claims.

## Operating mode
Codex must work in phases:

1. Discover
2. Plan
3. Design API
4. Implement
5. Validate
6. Review
7. Report

Do not skip discovery. Most bad component work starts because the agent writes code before understanding the existing project.

## Phase 1: Discover
Before editing, inspect the repository.

Required checks:

```bash
ls
find . -maxdepth 3 -iname '*agent*' -o -iname 'AGENTS.md'
cat package.json
```

Then inspect likely source folders:

```bash
find src app components -maxdepth 3 -type f 2>/dev/null | head -120
```

Look for:

- App framework: Expo, React Native CLI, Expo Router, React Navigation.
- Language: TypeScript or JavaScript.
- Styling system: StyleSheet, NativeWind, styled-components, Restyle, Tamagui, React Native Paper, custom tokens.
- Component organization.
- Theme provider.
- Existing UI primitives.
- Test tooling.
- Lint/typecheck commands.

If the repo already has conventions, follow them. Do not impose a new architecture because it looks cleaner in isolation.

## Phase 2: Plan
Before coding, write a short plan in the Codex task thread.

The plan must include:

- Component(s) to create or modify.
- Public API shape.
- Token/theme source to use.
- Files expected to change.
- Validation commands to run.
- Known uncertainty or risky assumption.

Example:

```md
Plan:
- Add `src/components/ui/Button` as a primitive.
- Props: `label`, `variant`, `size`, `loading`, `disabled`, `leftIcon`, `rightIcon`, `onPress`.
- Use existing `src/theme/tokens.ts`; no new dependencies.
- Add tests using React Native Testing Library.
- Run `pnpm typecheck`, `pnpm lint`, `pnpm test Button`.
Risk: no existing dark-mode theme found, so styles will use current static tokens only.
```

If the requested work is vague, make the smallest reasonable assumption and state it. Do not block forever waiting for clarification unless the missing detail could cause destructive changes.

## Phase 3: Design the API
Create the API before implementation.

Rules:

- Use semantic variants, not arbitrary style props.
- Keep public props minimal.
- Use discriminated unions where states require different props.
- Include accessibility props where useful.
- Include `testID` only where project tests/e2e use it.
- Do not expose implementation details.

Good API:

```ts
export type CardVariant = 'default' | 'elevated' | 'outlined';

export type CardProps = React.PropsWithChildren<{
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  testID?: string;
}>;
```

Bad API:

```ts
export type CardProps = {
  bg?: string;
  shadow?: any;
  forHome?: boolean;
  magic?: boolean;
};
```

Reject bad APIs even if they are faster to code.

## Phase 4: Implement
Implementation order:

1. Add or reuse tokens/theme.
2. Add types.
3. Add component.
4. Add index export.
5. Add tests/stories/examples.
6. Update consuming screen only if requested.

Rules:

- Make the smallest useful change.
- Preserve existing naming and folder conventions.
- Do not mix package managers.
- Do not add dependencies without explicit approval.
- Do not reformat unrelated files.
- Do not rewrite an entire screen to add one component.
- Avoid clever abstractions. Simple beats impressive.

## Phase 5: Validate
Run commands based on `package.json`.

Preferred order:

```bash
# install only if needed and lockfile exists
npm run typecheck
npm run lint
npm test
```

Adjust for package manager:

- `pnpm` if `pnpm-lock.yaml` exists.
- `yarn` if `yarn.lock` exists.
- `npm` if `package-lock.json` exists.
- `bun` if `bun.lockb` or `bun.lock` exists.

If there is no typecheck script, run the closest available command, such as:

```bash
npx tsc --noEmit
```

If tests are unavailable, say so. Do not pretend validation happened.

## Phase 6: Review
Codex must review its own diff before final response.

Run:

```bash
git diff --stat
git diff
```

Check for:

- Accidental unrelated changes.
- Hardcoded colors/spacing outside token layer.
- Dead imports.
- Any/unknown abuse.
- Missing exports.
- Platform-specific mistakes.
- Accessibility holes.
- Test gaps.
- Overengineering.

If the diff is messy, clean it before reporting.

## Phase 7: Report
Final response must be direct and factual.

Use this format:

```md
## Changed
- `src/components/ui/Button/Button.tsx`
- `src/components/ui/Button/Button.types.ts`
- `src/components/ui/Button/Button.test.tsx`

## API
- `variant`: `primary | secondary | ghost | danger`
- `size`: `sm | md | lg`
- Supports `loading`, `disabled`, icons, accessibility label, and test ID.

## Validation
- `pnpm typecheck` passed.
- `pnpm lint` passed.
- `pnpm test Button` passed.

## Risks
- No Storybook exists, so usage is documented in a folder README instead.
- Dark mode tokens are not present in the repo, so this component follows the current static theme.
```

Never say “done” if validation failed. Say exactly what failed and why.

## Multi-agent workflow
For larger component-system work, split agents by responsibility.

### Agent A: Design-system auditor
Goal: inspect existing tokens, primitives, styling patterns, and inconsistencies.

Output:

- Current structure
- Existing reusable components
- Token/theme gaps
- Risky duplicated UI patterns
- Recommended component priorities

### Agent B: Component implementer
Goal: implement one component or a small related set.

Constraints:

- No new dependencies.
- No unrelated screen rewrites.
- Must add types and tests.

### Agent C: Reviewer
Goal: review diff for maintainability, API quality, accessibility, platform safety, and test coverage.

Reviewer must be critical. If the component is fake-reusable, say so.

## Task templates

### Create a primitive component
```md
Create a reusable React Native primitive component named `<ComponentName>`.
Follow existing project conventions.
Use theme/tokens, TypeScript, accessibility states, and tests.
Do not add dependencies.
Report files changed, API, validation, and risks.
```

### Refactor duplicated UI into a component
```md
Find duplicated UI matching `<description>` and extract a reusable component.
Keep behavior unchanged.
Do not refactor unrelated logic.
Add/update tests where available.
Report every consuming file changed and any compromises.
```

### Review a component
```md
Review `<ComponentPath>` as a reusable React Native component.
Check API design, token usage, accessibility, platform behavior, performance, tests, and overengineering.
Return concrete fixes, not vague advice.
```

### Build a design-system foundation
```md
Audit the current React Native UI structure and propose the smallest design-system foundation.
Create only the minimum tokens/primitives needed for the requested feature.
Do not migrate the whole app unless asked.
```

## Hard stop rules
Codex must stop and ask before:

- Adding a new production dependency.
- Replacing the styling system.
- Migrating navigation.
- Changing app-wide theme behavior.
- Rewriting more than one unrelated screen.
- Removing existing components.
- Changing public API used in multiple places without updating all usages.

## Brutal quality bar
Reject work that has these problems:

- “Reusable” component with props named after screens.
- Hardcoded visual values everywhere.
- No accessibility for pressable controls.
- Business logic inside primitive UI.
- Giant component with many unrelated modes.
- New dependency for something React Native already handles.
- No validation run and no honest explanation.
- Diff includes unrelated formatting churn.

A smaller, honest component is better than a giant “flexible” component that nobody can safely use.
