<div class="di-marquee" tabindex="0" aria-label="Animated brand ticker">
<div class="di-track">@for($i=0;$i<2;$i++)<div class="di-set" @if($i===1) aria-hidden="true" @endif>@foreach(['ORBIT','NABUX','STUDIO','FORM','MONO'] as $brand)<span>{{ $brand }}</span>@endforeach</div>@endfor</div>
</div>
<style>
.di-marquee{overflow:hidden;border:1px solid var(--nx-border);border-radius:16px;padding:24px 0}.di-track{display:flex;width:max-content;animation:di-scroll 14s linear infinite}.di-set{display:flex;flex:none}.di-set span{padding:12px 25px;font-size:1.3rem;font-weight:800;min-width:130px;text-align:center}.di-marquee:hover .di-track,.di-marquee:focus .di-track{animation-play-state:paused}@keyframes di-scroll{to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.di-track{animation:none}.di-marquee{overflow:auto}}
</style>
<p><a href="/design-lab/vendor/marquee.tsx" download>React TSX source</a> · <a href="/design-lab/vendor/marquee.json" download>Registry JSON</a> · <a href="/design-lab/vendor/MAGICUI-LICENSE.txt">MIT License</a></p>
