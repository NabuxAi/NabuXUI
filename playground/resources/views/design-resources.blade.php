@php
    $lang = request()->query('lang');
    if (in_array($lang, ['fa', 'en'], true)) {
        session(['locale' => $lang]);
        app()->setLocale($lang);
    }
    $fa = app()->getLocale() === 'fa';
    $say = fn ($en, $faText) => $fa ? $faText : $en;
    $categories = ['all' => $say('All','همه'), 'inspiration' => $say('Design inspiration','الهام طراحی'), 'motion' => $say('Motion & presentation','موشن و ارائه'), 'components' => $say('UI components','کامپوننت‌های رابط کاربری'), 'icons' => $say('Icons & branding','آیکون و هویت بصری')];
    $resources = config('design-resources');
@endphp
<!DOCTYPE html>
<html lang="{{ $fa ? 'fa' : 'en' }}" dir="{{ $fa ? 'rtl' : 'ltr' }}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark">
<title>{{ $say('Design resources','منابع طراحی') }} · NabuXUI</title>
@nabuxuiHead
@nabuxuiStyles
<style>
body { margin:0; font-family:var(--nx-font-sans,system-ui,sans-serif); color:var(--nx-text); background:var(--nx-surface); }
.dr-wrap { max-width:1100px; margin:auto; padding:clamp(18px,4vw,48px); }
.dr-top {display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;}
.dr-top a {color:inherit; text-decoration:none; font-weight:700;}
.dr-hero {margin:clamp(30px,6vw,72px) 0 24px;}
.dr-hero h1 {font:800 clamp(2rem,5vw,3.8rem)/1.15 var(--nx-font-display,system-ui); margin:0 0 12px;}
.dr-hero p, .dr-domain, .dr-note {color:var(--nx-text-muted,#777);}
.dr-toolbar {display:flex; flex-wrap:wrap; gap:10px; margin:24px 0 14px;}
.dr-toolbar label {flex:1 1 230px;}
.dr-toolbar input,.dr-toolbar select {box-sizing:border-box; width:100%; font:inherit; color:inherit; background:var(--nx-surface); border:1px solid var(--nx-border,#999); border-radius:12px; padding:12px;}
.dr-toolbar select {width:auto; max-width:100%;}
.dr-grid {display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:14px;}
.dr-card {color:inherit; display:flex; flex-direction:column; gap:14px; padding:20px; text-decoration:none; border:1px solid var(--nx-border,#aaa); border-radius:18px; background:var(--nx-surface); transition:transform .18s,border-color .18s; overflow-wrap:anywhere;}
.dr-card:hover,.dr-card:focus-visible {transform:translateY(-3px);border-color:var(--nx-gold-text,#a88b45);}
.dr-card[hidden] {display:none;}
.dr-mark {width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--nx-gold-text,#b08c43) 15%,transparent);font-weight:800;}
.dr-card h2 {font-size:1.1rem;margin:0;display:flex;justify-content:space-between;gap:8px;}
.dr-card p {margin:0;font-size:.86rem;}
.dr-tag {font-size:.75rem;color:var(--nx-text-muted,#777);}
.dr-note {margin-top:24px;font-size:.85rem;}
@media(prefers-reduced-motion:reduce){.dr-card{transition:none}.dr-card:hover{transform:none}}
</style>
</head>
<body>
<main class="dr-wrap">
<header class="dr-top"><a href="{{ url('/') }}">← NabuXUI</a><a href="?lang={{ $fa ? 'en' : 'fa' }}">{{ $fa ? 'English' : 'فارسی' }}</a></header>
<section class="dr-hero"><h1>{{ $say('Design resources','منابع طراحی') }}</h1><p>{{ $say('A curated collection of external references for designing and building interfaces.','مجموعه‌ای از منابع بیرونی برای طراحی و ساخت رابط کاربری.') }}</p></section>
<div class="dr-toolbar">
<label><input id="dr-search" type="search" placeholder="{{ $say('Search resources…','جستجوی منابع…') }}" aria-label="{{ $say('Search resources','جستجوی منابع') }}"></label>
<select id="dr-filter" aria-label="{{ $say('Category','دسته‌بندی') }}">@foreach($categories as $key => $label)<option value="{{ $key }}">{{ $label }}</option>@endforeach</select>
</div>
<div class="dr-toolbar"><a href="{{ route('design.logos', ['lang' => $fa ? 'fa' : 'en']) }}">SVGL · 686 SVG logos</a><a href="{{ url('/components/design-imports/marquee') }}">21st.dev · Marquee demo + source</a></div>
<p><a href="{{ url('/components/native-studio/motion-gallery') }}">{{ $say('Nabu Native Studio · 15 original demos', 'استودیوی نابو · ۱۵ دموی اختصاصی') }}</a></p>
<p id="dr-count" role="status">{{ count($resources) }} {{ $say('resources','منبع') }}</p>
<div class="dr-grid">
@foreach($resources as $resource)
<a class="dr-card" data-category="{{ $resource[2] }}" href="{{ $resource[1] }}" target="_blank" rel="noopener noreferrer">
<span class="dr-mark" aria-hidden="true">{{ mb_substr($resource[0],0,1) }}</span>
<h2><span>{{ $resource[0] }}</span><span aria-hidden="true">↗</span></h2>
<p class="dr-domain" dir="ltr">{{ preg_replace('~^https://~','',$resource[1]) }}</p>
<span class="dr-tag">{{ $categories[$resource[2]] }}</span>
</a>
@endforeach
</div>
<p class="dr-note">{{ $say('External sites may have their own access requirements and licensing terms.','منابع خارجی ممکن است شرایط دسترسی و مجوزهای خاص خود را داشته باشند.') }}</p>
</main>
<script>
(()=>{const q=document.getElementById('dr-search'),f=document.getElementById('dr-filter'),cards=[...document.querySelectorAll('.dr-card')],count=document.getElementById('dr-count'),word=@json($say('resources','منبع'));function update(){let n=0;for(const c of cards){c.hidden=!(c.textContent.toLowerCase().includes(q.value.trim().toLowerCase())&&(f.value==='all'||f.value===c.dataset.category));if(!c.hidden)n++;}count.textContent=n+' '+word;}q.addEventListener('input',update);f.addEventListener('change',update);})();
</script>
</body></html>
