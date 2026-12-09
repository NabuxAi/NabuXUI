/**
 * @nabuxai/ui-vue — NabuXUI for Vue.
 *
 *   import '@nabuxai/ui-vue/css';
 *   import { useNxBehavior, nxTranslate } from '@nabuxai/ui-vue';
 */
export * from './internal/composable';
export * from './i18n';

// The twelve component seats, mirroring @nabuxai/ui-react's src/components.
export * from './components/text.vue';
export * from './components/button.vue';
export * from './components/form.vue';
export * from './components/card.vue';
export * from './components/chart.vue';
export * from './components/display.vue';
export * from './components/feedback.vue';
export * from './components/navigation.vue';
export * from './components/overlay.vue';
export * from './components/header.vue';
export * from './components/hero.vue';
export * from './components/pricing.vue';
export { default as NativeStudio } from './components/native-studio.vue';
export * from './components/native-studio-v2';
