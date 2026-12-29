import { useEffect, useState } from 'react';
import { Button, CommandPalette, Header, Kbd, NabuXUIProvider, type NavItem, SegmentedControl, ThemeSwitch, ThemeToggle, theme, Toaster } from '@nabuxai/ui-react';
import { SpringLab } from './sections/SpringLab';
import { HeroSection, TextSection } from './sections/intro';
import { FrameworksSection } from './sections/frameworks';
import { ButtonsSection, InputsSection } from './sections/actions';
import { CardsSection, ChartsSection, GridSection, PricingSection } from './sections/content';
import { LoadingSection, MicroSection, NavigationSection, NotificationsSection, TransitionsSection } from './sections/system';
import { type Framework, FRAMEWORKS, FrameworkContext, type Lang, LangContext, readFramework } from './lang';
import { TextBlocks } from './blocks/text';
import { ActionsBlocks } from './blocks/actions';
import { CardsBlocks } from './blocks/cards';
import { DataBlocks } from './blocks/data';
import { BackdropsBlocks } from './blocks/backdrops';
import { MenusBlocks } from './blocks/menus';
import { NavExtrasBlocks } from './blocks/nav-extras';
import { GlassBlocks } from './blocks/glass';
import { PickersBlocks } from './blocks/pickers';
import { PlatformBlocks } from './blocks/platform';
import { AgentBlocks } from './blocks/agent';
import { InteractBlocks } from './blocks/interact';
import { ChartsPlusBlocks } from './blocks/charts-plus';
import { EffectsBlocks } from './blocks/effects';
import { CtaBlocks } from './blocks/cta';
import { FlowsBlocks } from './blocks/flows';
import { FootersBlocks } from './blocks/footers';
import { HeroesBlocks } from './blocks/heroes';
import { IconMotionBlocks } from './blocks/icon-motion';
import { Icons3dBlocks } from './blocks/icons';
import { LoadersBlocks } from './blocks/loaders';
import { MapsBlocks } from './blocks/maps';
import { MotionFxBlocks } from './blocks/motion-fx';
import { NavbarsBlocks } from './blocks/navbars';
import { ScrollBlocks } from './blocks/scroll';
import { SectionsBlocks } from './blocks/sections';
import { ShadersBlocks } from './blocks/shaders';
import { TextFxBlocks } from './blocks/text-fx';
import { AmbientBlocks } from './blocks/ambient';
import { Depth3dBlocks } from './blocks/depth-3d';
import { EntrancesBlocks } from './blocks/entrances';
import { HoverFxBlocks } from './blocks/hover-fx';
import { KineticBlocks } from './blocks/kinetic';
import { MicroFxBlocks } from './blocks/micro-fx';
import { MotionSitesBlocks } from './blocks/motionsites';

const SECTIONS: Array<{ id: string; fa: string; en: string; icon: NonNullable<NavItem['children']>[number]['icon'] }> = [
  { id: 'text', fa: 'متن', en: 'Text', icon: 'edit' },
  { id: 'buttons', fa: 'دکمه', en: 'Buttons', icon: 'zap' },
  { id: 'inputs', fa: 'ورودی', en: 'Inputs', icon: 'sliders' },
  { id: 'cards', fa: 'کارت', en: 'Cards', icon: 'layers' },
  { id: 'charts', fa: 'نمودار', en: 'Charts', icon: 'chart' },
  { id: 'pricing', fa: 'قیمت‌گذاری', en: 'Pricing', icon: 'star' },
  { id: 'notifications', fa: 'اعلان', en: 'Notifications', icon: 'bell' },
  { id: 'micro', fa: 'ریزتعامل', en: 'Micro-interactions', icon: 'heart' },
  { id: 'spring-lab', fa: 'آزمایشگاه فنر', en: 'Spring lab', icon: 'play' },
  { id: 'transitions', fa: 'ترنزیشن صفحه', en: 'Page transitions', icon: 'arrow-right' },
  { id: 'loading', fa: 'بارگذاری', en: 'Loading', icon: 'cpu' },
  { id: 'grid', fa: 'گرید و بنتو', en: 'Grid & bento', icon: 'grid' },
  { id: 'navigation', fa: 'ناوبری', en: 'Navigation', icon: 'globe' },
  { id: 'frameworks', fa: 'فریم‌ورک‌ها', en: 'Frameworks', icon: 'command' },
];

/** The morphin-style block sections: listed in the menu and the palette so every part of the page is reachable from them. */
const BLOCK_GROUPS: Array<{ id: string; fa: string; en: string; icon: NonNullable<NavItem['children']>[number]['icon'] }> = [
  { id: 'glass', fa: 'بلوک‌های شیشه‌ای', en: 'Glass blocks', icon: 'sparkles' },
  { id: 'text-blocks', fa: 'بلوک‌های متن', en: 'Text blocks', icon: 'edit' },
  { id: 'actions-blocks', fa: 'بلوک‌های کنش', en: 'Action blocks', icon: 'zap' },
  { id: 'cards-blocks', fa: 'بلوک‌های کارت', en: 'Card blocks', icon: 'layers' },
  { id: 'data-blocks', fa: 'بلوک‌های داده', en: 'Data blocks', icon: 'chart' },
  { id: 'backdrops', fa: 'پس‌زمینه‌های متحرک', en: 'Animated backdrops', icon: 'image' },
  { id: 'menus-blocks', fa: 'منو و پنل‌های شکل‌پذیر', en: 'Menus & morphing panels', icon: 'sliders' },
  { id: 'platform-blocks', fa: 'پنجرهٔ اپ پلتفرمی', en: 'Platform app window', icon: 'grid' },
  { id: 'nav-extras-blocks', fa: 'فیلتر، آمار و مرتب‌سازی', en: 'Filter, stats & sort', icon: 'grid' },
  { id: 'cta-blocks', fa: 'دعوت به کنش', en: 'CTA', icon: 'zap' },
  { id: 'flows-blocks', fa: 'جریان‌های واقعی', en: 'Real flows', icon: 'arrow-right' },
  { id: 'footers-blocks', fa: 'فوترها', en: 'Footers', icon: 'arrow-up' },
  { id: 'heroes-blocks', fa: 'هیروها', en: 'Heroes', icon: 'sparkles' },
  { id: 'icon-motion-blocks', fa: 'آیکون‌های متحرک', en: 'Animated icons', icon: 'play' },
  { id: 'icons-blocks', fa: 'آیکون‌های سه‌بعدی', en: '3D icons', icon: 'star' },
  { id: 'loaders-blocks', fa: 'بارگذارها', en: 'Loaders', icon: 'cpu' },
  { id: 'maps-blocks', fa: 'نقشه', en: 'Maps', icon: 'globe' },
  { id: 'motion-fx-blocks', fa: 'حرکت‌های تعاملی', en: 'Motion FX', icon: 'heart' },
  { id: 'navbars-blocks', fa: 'نوبارها', en: 'Navbars', icon: 'menu' },
  { id: 'scroll-blocks', fa: 'اسکرول', en: 'Scroll', icon: 'chevron-down' },
  { id: 'sections-blocks', fa: 'بخش‌های لندینگ', en: 'Landing sections', icon: 'layers' },
  { id: 'shaders-blocks', fa: 'شیدرها', en: 'Shaders', icon: 'image' },
  { id: 'text-fx-blocks', fa: 'جادوی متن', en: 'Text FX', icon: 'wand' },
  { id: 'ambient-blocks', fa: 'پس‌زمینه‌های محیطی', en: 'Ambient', icon: 'image' },
  { id: 'depth-3d-blocks', fa: 'عمق سه‌بعدی', en: '3D depth', icon: 'layers' },
  { id: 'entrances-blocks', fa: 'ورودها', en: 'Entrances', icon: 'play' },
  { id: 'hover-fx-blocks', fa: 'هاورها', en: 'Hover FX', icon: 'zap' },
  { id: 'kinetic-blocks', fa: 'تایپوگرافی جنبشی', en: 'Kinetic type', icon: 'wand' },
  { id: 'micro-fx-blocks', fa: 'ریزتعامل‌ها', en: 'Micro FX', icon: 'heart' },
  { id: 'motionsites-blocks', fa: 'مجموعهٔ موشن‌سایتس', en: 'MotionSites collection', icon: 'sparkles' },
];

function readLang(): Lang {
  try {
    return localStorage.getItem('nabuxui.showcase.lang') === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [framework, setFramework] = useState<Framework>(readFramework);
  const [palette, setPalette] = useState(false);
  const fa = lang === 'fa';
  const tr = (a: string, b: string) => (fa ? a : b);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.title = fa ? 'NabuXUI · سیستم طراحی Nabux' : 'NabuXUI · the Nabux design system';
    try {
      localStorage.setItem('nabuxui.showcase.lang', lang);
    } catch {
      /* not persisted */
    }
  }, [lang, fa]);

  useEffect(() => {
    try {
      localStorage.setItem('nabuxui.showcase.framework', framework);
    } catch {
      /* not persisted */
    }
  }, [framework]);

  useEffect(() => {
    const open = () => setPalette(true);
    window.addEventListener('sc-command', open);
    return () => window.removeEventListener('sc-command', open);
  }, []);

  const nav: NavItem[] = [
    {
      label: tr('کامپوننت‌ها', 'Components'),
      columns: 2,
      children: SECTIONS.slice(0, 8).map((s) => ({ label: tr(s.fa, s.en), href: `#${s.id}`, icon: s.icon, description: tr('نمایش و نمونه کد', 'Demo and code') })),
    },
    {
      label: tr('بلوک‌ها', 'Blocks'),
      columns: 2,
      children: BLOCK_GROUPS.map((s) => ({ label: tr(s.fa, s.en), href: `#${s.id}`, icon: s.icon })),
    },
    {
      label: tr('حرکت', 'Motion'),
      columns: 1,
      children: SECTIONS.slice(8).map((s) => ({ label: tr(s.fa, s.en), href: `#${s.id}`, icon: s.icon })),
    },
    { label: tr('قیمت‌گذاری', 'Pricing'), href: '#pricing' },
    { label: 'GitHub', href: 'https://github.com/NabuxAi' },
  ];

  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Snippet-framework switch. SegmentedControl takes no extra DOM props, so the
  // data-desktop hide-below-56rem rule rides on the desktop wrapper; the same
  // control also fills the mobile menu footer, keeping the switch usable at any width.
  const frameworkSwitch = (
    <SegmentedControl
      size="sm"
      aria-label={tr('فریم‌ورک نمونه‌کدها', 'Snippet framework')}
      value={framework}
      onValueChange={(value) => setFramework(value as Framework)}
      options={FRAMEWORKS.map((option) => ({ value: option.value, label: option.label }))}
    />
  );

  // Language and theme live in the header bar, but they must also be reachable
  // from the menu itself: on a phone the drawer is the only comfortable place.
  const mobileSettings = (
    <div style={{ display: 'grid', gap: 'var(--nx-space-3)', justifyItems: 'stretch' }}>
      {frameworkSwitch}
      <div style={{ display: 'flex', gap: 'var(--nx-space-2)', alignItems: 'center', justifyContent: 'space-between' }}>
        <Button variant="ghost" size="sm" onClick={() => setLang(fa ? 'en' : 'fa')} lang={fa ? 'en' : 'fa'}>
          {fa ? 'English' : 'فارسی'}
        </Button>
        <ThemeSwitch label={tr('پوسته', 'Theme')} />
      </div>
    </div>
  );

  return (
    <LangContext.Provider value={lang}>
      <FrameworkContext.Provider value={{ framework, setFramework }}>
        <NabuXUIProvider locale={lang}>
          <a className="nx-skip-link nx-visually-hidden" href="#main">
            {tr('رفتن به محتوا', 'Skip to content')}
          </a>
          <Header
            variant="floating"
            hideOnScroll
            aria-label={tr('ناوبری اصلی', 'Main navigation')}
            brand={
              <>
                <span className="sc-logo" aria-hidden="true">
                  N
                </span>
                <span>
                  Nabu<span className="sc-brand-x">X</span>UI
                </span>
              </>
            }
            items={nav}
            mobileActions={mobileSettings}
            actions={
              <>
                <Button variant="ghost" size="sm" data-desktop="" onClick={() => setPalette(true)} icon="search" aria-keyshortcuts="Meta+K Control+K">
                  <span dir="ltr">
                    <Kbd>⌘K</Kbd>
                  </span>
                </Button>
                <div data-desktop="">{frameworkSwitch}</div>
                <Button variant="ghost" size="sm" onClick={() => setLang(fa ? 'en' : 'fa')} lang={fa ? 'en' : 'fa'}>
                  {fa ? 'English' : 'فارسی'}
                </Button>
                <ThemeToggle />
              </>
            }
          />
          <main id="main" className="sc-main" tabIndex={-1}>
            <HeroSection />
            <FrameworksSection />
            <GlassBlocks />
            <TextSection />
            <TextBlocks />
            <ButtonsSection />
            <ActionsBlocks />
            <InputsSection />
            <CardsSection />
            <CardsBlocks />
            <ChartsSection />
            <DataBlocks />
            <PricingSection />
            <NotificationsSection />
            <MicroSection />
            <SpringLab />
            <TransitionsSection />
            <LoadingSection />
            <GridSection />
            <NavigationSection />
            <BackdropsBlocks />
            <MenusBlocks />
            <PlatformBlocks />
            <NavExtrasBlocks />
            <PickersBlocks />
            <AgentBlocks />
            <InteractBlocks />
            <ChartsPlusBlocks />
            <EffectsBlocks />
            <HeroesBlocks />
            <NavbarsBlocks />
            <FootersBlocks />
            <CtaBlocks />
            <ScrollBlocks />
            <Icons3dBlocks />
            <IconMotionBlocks />
            <TextFxBlocks />
            <LoadersBlocks />
            <MotionFxBlocks />
            <MapsBlocks />
            <ShadersBlocks />
            <FlowsBlocks />
            <SectionsBlocks />
            <AmbientBlocks />
            <Depth3dBlocks />
            <EntrancesBlocks />
            <HoverFxBlocks />
            <KineticBlocks />
            <MicroFxBlocks />
            <MotionSitesBlocks />
          </main>
          <footer className="sc-footer">
            <div className="sc-container">
              {tr('NabuXUI · سیستم طراحی Nabux برای Livewire، Inertia و React', 'NabuXUI · the Nabux design system for Livewire, Inertia and React')}
            </div>
          </footer>
          <Toaster />
          <CommandPalette
            open={palette}
            onOpenChange={setPalette}
            groups={[
              {
                label: tr('بخش‌ها', 'Sections'),
                items: SECTIONS.map((s) => ({ id: s.id, label: tr(s.fa, s.en), icon: s.icon, keywords: [s.en, s.fa], onSelect: go(s.id) })),
              },
              {
                label: tr('بلوک‌ها', 'Blocks'),
                items: BLOCK_GROUPS.map((s) => ({ id: s.id, label: tr(s.fa, s.en), icon: s.icon, keywords: [s.en, s.fa], onSelect: go(s.id) })),
              },
              {
                label: tr('فرمان‌ها', 'Commands'),
                items: [
                  { id: 'lang', label: fa ? 'Switch to English' : 'تغییر به فارسی', icon: 'globe', onSelect: () => setLang(fa ? 'en' : 'fa') },
                  { id: 'theme', label: tr('رفتن به حالت تیره', 'Switch to dark mode'), icon: 'moon', onSelect: () => theme.set('dark') },
                  { id: 'theme-light', label: tr('رفتن به حالت روشن', 'Switch to light mode'), icon: 'sun', onSelect: () => theme.set('light') },
                  { id: 'theme-system', label: tr('پیروی از سیستم', 'Follow the system theme'), icon: 'settings', onSelect: () => theme.set('system') },
                  { id: 'top', label: tr('برگشت به بالا', 'Back to top'), icon: 'arrow-up', onSelect: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                ],
              },
            ]}
          />
        </NabuXUIProvider>
      </FrameworkContext.Provider>
    </LangContext.Provider>
  );
}
