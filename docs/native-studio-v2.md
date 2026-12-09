# Nabu Native Studio V2

Five original UI patterns share a framework-independent TypeScript behavior and token-based stylesheet. Thin React, Vue and Svelte adapters mount and dispose the same behavior. No external assets or library code are copied. The adapters mount client-side; server rendering provides the host div. The existing Blade demos and previously exported NativeStudio remain unchanged.

## Usage

- React: import NativeStudioV2 from the named exports of @nabuxai/ui-react and import @nabuxai/ui-react/css.
- Vue: import NativeStudioV2 from the named exports of @nabuxai/ui-vue and import @nabuxai/ui-vue/css.
- Svelte: import NativeStudioV2 from the named exports of @nabuxai/ui-svelte and import @nabuxai/ui-svelte/css.

Pass mode (slides, motion, easing, tabs or brand), locale (en or fa), and an optional six-digit hex accent. Tabs support arrow, Home and End navigation and tab/panel semantics. Motion respects reduced motion; the orb can be paused. DOM lifecycle cleanup removes listeners and the mounted view.

## Validation

Run the workspace build and package tests before release. Core helper assertions are in packages/core/test/native-studio.test.ts. Full framework builds and browser interaction tests remain to be verified. The ten other Blade demo patterns are not yet ported.
