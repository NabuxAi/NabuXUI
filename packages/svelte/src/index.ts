/**
 * @nabuxai/ui-svelte — NabuXUI for Svelte.
 *
 *   import '@nabuxai/ui-svelte/css';
 *   import { nxBehavior, nxTranslate } from '@nabuxai/ui-svelte';
 */
export * from './internal/actions';
export * from './i18n';

// The twelve component seats, mirroring @nabuxai/ui-react's src/components.
export * from './components/text.svelte';
export * from './components/button.svelte';
export * from './components/form.svelte';
export * from './components/card.svelte';
export * from './components/chart.svelte';
export * from './components/display.svelte';
export * from './components/feedback.svelte';
export * from './components/navigation.svelte';
export * from './components/overlay.svelte';
export * from './components/header.svelte';
export * from './components/hero.svelte';
export * from './components/pricing.svelte';
export { default as NativeStudio } from './components/native-studio.svelte';
export * from './components/native-studio-v2';
