@php
$items = json_decode(file_get_contents(public_path('design-lab/svgl-index.json')), true);
$q = trim((string) request()->query('q', ''));
$matches = array_values(array_filter($items, fn($item) => $q === '' || stripos($item['title'], $q) !== false));
$page = max(1, min((int) request()->query('page', 1), max(1, (int) ceil(count($matches)/48))));
$fa = request()->query('lang') === 'fa';
@endphp
<!doctype html><html lang="{{ $fa ? 'fa' : 'en' }}" dir="{{ $fa ? 'rtl' : 'ltr' }}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SVGL · NabuXUI</title>@nabuxuiHead @nabuxuiStyles
<style>
body{margin:0;background:var(--nx-surface);color:var(--nx-text);font:16px system-ui,sans-serif}main{max-width:1100px;margin:auto;padding:24px}a{color:inherit}form{display:flex;gap:8px;flex-wrap:wrap}input,button{font:inherit;padding:12px;border:1px solid #8887;border-radius:12px}input{flex:1;min-width:120px}.logos{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px}.logo{display:grid;gap:10px;justify-items:center;text-align:center;padding:18px 8px;border:1px solid #8886;border-radius:16px;overflow-wrap:anywhere}.logo img{width:54px;height:54px;object-fit:contain;background:#fff;padding:8px;border-radius:10px}nav{display:flex;justify-content:space-between;margin:24px 0}
</style></head><body><main>
<a href="/design-resources">← NabuXUI</a><h1>{{ $fa ? 'کتابخانه لوگوهای SVG' : 'SVG logo library' }}</h1>
<p>{{ count($items) }} {{ $fa ? 'لوگو از فهرست رسمی SVGL' : 'logos indexed from the official SVGL API' }}</p>
<form method="get"><input type="hidden" name="lang" value="{{ $fa ? 'fa' : 'en' }}"><input name="q" value="{{ $q }}" placeholder="React, Figma, Apple…" aria-label="Search logos"><button>{{ $fa ? 'جستجو' : 'Search' }}</button></form><p>{{ count($matches) }} results</p>
<div class="logos">@foreach(array_slice($matches, ($page-1)*48,48) as $item)<a class="logo" href="{{ $item['route'] }}" target="_blank" rel="noopener noreferrer"><img src="{{ $item['route'] }}" alt="" loading="lazy" referrerpolicy="no-referrer"><b>{{ $item['title'] }}</b><small>SVG ↗</small></a>@endforeach</div>
<nav>@if($page>1)<a href="?{{ http_build_query(['q'=>$q,'page'=>$page-1,'lang'=>$fa?'fa':'en']) }}">← Previous</a>@endif<span>{{ $page }} / {{ max(1,ceil(count($matches)/48)) }}</span>@if($page*48<count($matches))<a href="?{{ http_build_query(['q'=>$q,'page'=>$page+1,'lang'=>$fa?'fa':'en']) }}">Next →</a>@endif</nav>
<p>Source: <a href="https://svgl.app">SVGL</a>. Brand marks are subject to their owners' usage and trademark terms. SVG files are served by SVGL.</p></main></body></html>
