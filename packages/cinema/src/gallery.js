import { esc } from './page.js';

const WORDS = {
  en: { title: 'Cinema templates', line: 'Six ways to film a product', text: 'Each page is one 3D scene that follows the reader’s scroll. No video files, no libraries, eighteen kilobytes of script.', open: 'Watch', scenes: 'Eighteen scenes', scenesText: 'Any template can be shot with any of these.', home: 'NabuXUI' },
  fa: { title: 'قالب‌های سینمایی', line: 'شش راه برای فیلم کردن یک محصول', text: 'هر صفحه یک صحنه‌ی سه‌بعدی است که با اسکرول خواننده جلو می‌رود؛ بدون فایل ویدئو، بدون کتابخانه، با هجده کیلوبایت اسکریپت.', open: 'تماشا', scenes: 'هجده صحنه', scenesText: 'هر قالب را می‌شود با هرکدام از این صحنه‌ها ساخت.', home: 'NabuXUI' },
  ar: { title: 'قوالب سينمائية', line: 'ست طرق لتصوير منتج', text: 'كل صفحة مشهد ثلاثي الأبعاد يتبع تمرير القارئ؛ بلا ملفات فيديو ولا مكتبات، وبثمانية عشر كيلوبايت من الشيفرة.', open: 'شاهد', scenes: 'ثمانية عشر مشهدًا', scenesText: 'يمكن تصوير أي قالب بأي مشهد منها.', home: 'NabuXUI' },
};
const ABOUT = {
  object: { en: ['One object', 'A single thing turned in the light, with room beside it for a few words.'], fa: ['یک شیء', 'یک چیز که در نور می‌چرخد و کنارش جا برای چند جمله هست.'], ar: ['قطعة واحدة', 'شيء واحد يدور في الضوء، وبجانبه مساحة لكلمات قليلة.'] },
  journey: { en: ['The journey', 'A line runs down the page from station to station and a light travels it.'], fa: ['سفر', 'خطی از ایستگاهی به ایستگاه دیگر می‌رود و نور رویش سفر می‌کند.'], ar: ['الرحلة', 'خط يمتد من محطة إلى أخرى والضوء يسير عليه.'] },
  night: { en: ['One night', 'From late evening to first light, with the clock always in view.'], fa: ['یک شب', 'از آخر شب تا روشنی صبح، با ساعتی که همیشه پیداست.'], ar: ['ليلة واحدة', 'من آخر الليل حتى أول الضوء، والساعة ظاهرة دائمًا.'] },
  subtitle: { en: ['Subtitles', 'A widescreen frame, words as subtitles, features as end credits.'], fa: ['زیرنویس', 'قاب عریض سینما؛ متن‌ها زیرنویس‌اند و ویژگی‌ها تیتراژ پایانی.'], ar: ['الترجمة', 'إطار عريض: الكلام ترجمة والمزايا شارة ختام.'] },
  archive: { en: ['The archive', 'A walk through an endless hall until one tablet lights up.'], fa: ['بایگانی', 'راه رفتن در تالاری بی‌انتها تا یک لوح روشن شود.'], ar: ['الأرشيف', 'سير في قاعة بلا نهاية حتى يضيء لوح واحد.'] },
  machine: { en: ['The machine', 'Its steps go by while the mechanism turns, and visitors can turn it by hand.'], fa: ['سازوکار', 'مرحله‌ها می‌گذرند و دستگاه می‌چرخد؛ بازدیدکننده هم می‌تواند بچرخاندش.'], ar: ['الآلية', 'تمر الخطوات والآلة تدور، ويمكن للزائر أن يديرها بيده.'] },
};
const file = lang => (lang === 'fa' ? 'index.html' : `index.${lang}.html`);

/** The page that lists the six templates and the scenes they can be shot with. */
export function renderGallery(films, scenes, lang) {
  const w = WORDS[lang];
  const rtl = lang !== 'en';
  const cards = films.map(f => {
    const [name, about] = ABOUT[f.slug][lang];
    return `<a class="g-film" href="${f.slug}.${lang}.html"><img src="posters/${f.in(lang).scene}.webp" alt="" width="1440" height="810" loading="lazy"><span><strong>${esc(name)}</strong><small>${esc(about)}</small></span></a>`;
  }).join('');
  return `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#04040b">
<title>${esc(w.title)} · NabuXUI</title><meta name="description" content="${esc(w.text)}"><link rel="stylesheet" href="cinema.css"><style>
.g{min-height:100vh;padding:0 var(--cx-gut) 90px}.g header{display:flex;align-items:center;gap:18px;min-height:76px}.g header a{color:inherit;text-decoration:none;min-height:44px;display:inline-flex;align-items:center;padding:0 6px}.g header a:first-child{margin-inline-end:auto;font-size:19px;font-weight:700}
.g-head{padding:clamp(50px,11vh,120px) 0 clamp(40px,7vh,80px);max-width:1000px}.g-head h1{font-size:clamp(42px,6.6vw,108px)}.g-head p{margin-top:22px;max-width:36em;color:var(--cx-mute);font-size:clamp(17px,1.4vw,21px)}
.g-films{display:grid;grid-template-columns:repeat(12,1fr);gap:14px}.g-film{position:relative;grid-column:span 6;overflow:hidden;border-radius:4px;color:inherit;text-decoration:none;aspect-ratio:16/9;background:#0b0a18}.g-film:nth-child(4n+1),.g-film:nth-child(4n){grid-column:span 7;aspect-ratio:auto}.g-film:nth-child(4n+2),.g-film:nth-child(4n+3){grid-column:span 5;aspect-ratio:auto;min-height:340px}
.g-film img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--cx-out)}.g-film span{position:absolute;inset:auto 0 0;padding:90px 26px 22px;background:linear-gradient(transparent,rgb(4 4 11/.9))}.g-film strong{display:block;font-size:clamp(24px,2.3vw,36px);font-weight:300;line-height:1.4}.g-film small{display:block;font-size:16px;color:var(--cx-mute);max-width:34em}
.g-scenes{margin-top:clamp(80px,13vh,150px)}.g-scenes ul{margin-top:34px!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}.g-scenes img{width:100%;height:auto;display:block;border-radius:3px}.g-scenes li{font-family:"Cinema Latin",sans-serif;color:var(--cx-mute);font-size:15px}
@media(hover:hover){.g-film:hover img{transform:scale(1.035)}}@media(max-width:860px){.g-film.g-film.g-film{grid-column:1/-1;aspect-ratio:4/3;min-height:0}}
</style></head><body class="cx-page"><div class="cx g" lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}">
<header><a href="/" dir="ltr">${w.home}</a>${[['en', 'EN'], ['fa', 'فا'], ['ar', 'ع']].filter(([l]) => l !== lang).map(([l, label]) => `<a href="${file(l)}" lang="${l}" hreflang="${l}">${label}</a>`).join('')}</header>
<main><div class="g-head"><h1>${esc(w.line).replace(/(\S+ \S+)$/, '<b>$1</b>')}</h1><p>${esc(w.text)}</p></div><div class="g-films">${cards}</div>
<section class="g-scenes"><h2>${esc(w.scenes)}</h2><p>${esc(w.scenesText)}</p><ul>${Object.keys(scenes).map(n => `<li dir="ltr"><img src="posters/${n}.webp" alt="" width="1440" height="810" loading="lazy">${n}</li>`).join('')}</ul></section></main></div></body></html>
`;
}
export const galleryFile = file;
