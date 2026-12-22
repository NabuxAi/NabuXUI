/**
 * Six demonstration films, one per template, in English, Persian and Arabic.
 * The businesses are invented; replace the words and keep the structure.
 */
const langs = [['en', 'EN'], ['fa', 'فا'], ['ar', 'ع']];
const film = (slug, shared, copy) => ({
  slug,
  in: lang => ({
    ...shared, ...copy[lang], lang, slug,
    menu: langs.filter(([l]) => l !== lang).map(([l, label]) => ({ lang: l, label, href: `${slug}.${l}.html` })),
  }),
});
const go = (label, href = '#ticket') => ({ label, href });

export const films = [
  film('object', { template: 'object', scene: 'seal' }, {
    en: {
      title: 'Imprint · seals cut by hand', description: 'A film template built around one object turning in the light.',
      brand: { name: 'Im**print**' },
      open: { name: 'Im**print**', line: 'Your name, cut in stone', text: 'We cut cylinder seals from lapis, by hand, one at a time.', action: go('Order a seal'), second: go('See the price') },
      shots: [
        { name: 'The print', title: 'It rolls once and **says who you are**', text: 'Four thousand years ago this was a signature. It still works on wax, clay and thick paper.' },
        { name: 'The cut', title: 'Every mark is **cut backwards**', text: 'The engraver works in mirror image, so the print comes out the right way round.' },
        { name: 'The edge', title: 'Gold at both ends, so **the stone never touches the table**' },
      ],
      rows: { name: 'What you get', title: 'What arrives in **the box**', items: [
        { t: 'The seal', d: 'Lapis lazuli, 38 mm tall, with a gold cap at each end.' },
        { t: 'A practice tablet', d: 'Soft clay that never dries. Roll it, smooth it over, roll it again.' },
        { t: 'Your drawing', d: 'The design on paper at five times its size, signed by the engraver.' } ] },
      ticket: { chapter: 'Price', name: 'One seal, **one name**', text: 'We send the drawing first. Cutting starts after you approve it.', points: ['Up to twelve characters in any script', 'Two rounds of drawing', 'Delivered in five weeks'], price: '$640', unit: 'per seal', action: go('Order a seal', 'mailto:studio@example.com') },
      faq: { chapter: 'Questions', title: 'Before you **order**', items: [
        { q: 'Can it carry a logo?', a: 'Yes, if it still reads at one centimetre. Send it and we will tell you honestly.' },
        { q: 'What if the stone cracks while you cut it?', a: 'We start again with another stone. That cost is ours.' } ] },
      close: { chapter: 'Order', title: 'Leave a mark **that is yours**', action: go('Order a seal') },
      bar: { title: 'Imprint seal', text: '$640', action: go('Order a seal') },
    },
    fa: {
      title: 'ایمپرینت · مُهر دست‌ساز', description: 'قالبی سینمایی که دور یک شیء در نور می‌چرخد.',
      brand: { name: 'Im**print**' },
      open: { name: 'Im**print**', line: 'اسم تو، روی سنگ', text: 'مُهر استوانه‌ای را از سنگ لاجورد می‌تراشیم؛ با دست و یکی‌یکی.', action: go('سفارش مُهر'), second: go('دیدن قیمت') },
      shots: [
        { name: 'نقش', title: 'یک بار می‌غلتد و **می‌گوید تو کی هستی**', text: 'چهار هزار سال پیش امضا همین بود. هنوز هم روی موم، گِل و کاغذ ضخیم کار می‌کند.' },
        { name: 'تراش', title: 'هر نشانه **برعکس تراشیده می‌شود**', text: 'حکاک تصویر آینه‌ای را می‌کند تا نقش، درست روی گِل بنشیند.' },
        { name: 'لبه', title: 'دو سرش طلاست، تا **سنگ به میز نخورد**' },
      ],
      rows: { name: 'داخل جعبه', title: 'چه چیزی **به دستت می‌رسد**', items: [
        { t: 'خود مُهر', d: 'سنگ لاجورد، به بلندی ۳۸ میلی‌متر، با کلاهک طلا در دو سر.' },
        { t: 'لوح تمرین', d: 'گِل نرمی که خشک نمی‌شود. بغلتان، صافش کن، دوباره بغلتان.' },
        { t: 'طرح تو', d: 'نقشه‌ی مُهر روی کاغذ، پنج برابر اندازه‌ی واقعی، با امضای حکاک.' } ] },
      ticket: { chapter: 'قیمت', name: 'یک مُهر، **یک نام**', text: 'اول طرح را می‌فرستیم. تراش بعد از تأیید تو شروع می‌شود.', points: ['تا دوازده نویسه، به هر خطی', 'دو نوبت اصلاح طرح', 'تحویل در پنج هفته'], price: '۶۴۰ دلار', unit: 'برای هر مُهر', action: go('سفارش مُهر', 'mailto:studio@example.com') },
      faq: { chapter: 'سؤال‌ها', title: 'قبل از **سفارش**', items: [
        { q: 'لوگو هم می‌شود؟', a: 'اگر در یک سانتی‌متر هنوز خوانا باشد، بله. بفرست تا صادقانه بگوییم.' },
        { q: 'اگر سنگ موقع تراش ترک بردارد چه؟', a: 'با سنگ دیگری از نو شروع می‌کنیم و هزینه‌اش با ماست.' } ] },
      close: { chapter: 'سفارش', title: 'ردّی بگذار **که مال خودت باشد**', action: go('سفارش مُهر') },
      bar: { title: 'مُهر ایمپرینت', text: '۶۴۰ دلار', action: go('سفارش مُهر') },
    },
    ar: {
      title: 'إمبرنت · أختام تُنحت باليد', description: 'قالب سينمائي يدور حول قطعة واحدة في الضوء.',
      brand: { name: 'Im**print**' },
      open: { name: 'Im**print**', line: 'اسمك منقوش في الحجر', text: 'ننحت الأختام الأسطوانية من اللازورد، يدويًا، قطعةً قطعة.', action: go('اطلب ختمًا'), second: go('السعر') },
      shots: [
        { name: 'الأثر', title: 'يتدحرج مرة واحدة **فيقول من أنت**', text: 'قبل أربعة آلاف عام كان هذا هو التوقيع. وما زال يعمل على الشمع والطين والورق السميك.' },
        { name: 'النحت', title: 'كل علامة **تُنحت معكوسة**', text: 'يعمل النحّات على صورة المرآة كي يخرج الأثر صحيحًا.' },
        { name: 'الحافة', title: 'ذهب عند الطرفين، **فلا يلامس الحجر الطاولة**' },
      ],
      rows: { name: 'في العلبة', title: 'ما الذي **يصلك**', items: [
        { t: 'الختم', d: 'حجر لازورد بارتفاع ٣٨ ملم، بغطاء ذهبي عند كل طرف.' },
        { t: 'لوح للتمرين', d: 'طين ليّن لا يجف. دحرج الختم، سوِّ السطح، ثم أعد.' },
        { t: 'رسمك', d: 'التصميم على الورق بخمسة أضعاف حجمه، موقّعًا من النحّات.' } ] },
      ticket: { chapter: 'السعر', name: 'ختم واحد، **اسم واحد**', text: 'نرسل الرسم أولًا، ويبدأ النحت بعد موافقتك.', points: ['حتى اثني عشر حرفًا بأي خط', 'جولتان لتعديل الرسم', 'التسليم خلال خمسة أسابيع'], price: '٦٤٠ دولارًا', unit: 'للختم الواحد', action: go('اطلب ختمًا', 'mailto:studio@example.com') },
      faq: { chapter: 'أسئلة', title: 'قبل أن **تطلب**', items: [
        { q: 'هل يمكن نقش شعار؟', a: 'نعم، إن بقي مقروءًا بعرض سنتيمتر واحد. أرسله وسنخبرك بصراحة.' },
        { q: 'ماذا لو تشقق الحجر أثناء النحت؟', a: 'نبدأ من جديد بحجر آخر، والتكلفة علينا.' } ] },
      close: { chapter: 'الطلب', title: 'اترك أثرًا **يخصّك وحدك**', action: go('اطلب ختمًا') },
      bar: { title: 'ختم إمبرنت', text: '٦٤٠ دولارًا', action: go('اطلب ختمًا') },
    },
  }),

  film('journey', { template: 'journey', scene: 'road' }, {
    en: {
      title: 'Lantern · a six-week writing course', description: 'A film template where a light travels the page from station to station.',
      brand: { name: 'Lan**tern**' },
      open: { name: 'Lan**tern**', line: 'Six weeks, **one finished story**', text: 'A small writing group that meets on Tuesday evenings, online.', action: go('Take a seat') },
      path: { steps: [
        { t: 'Find the first line', d: 'You bring a memory. By the end of the evening it has an opening sentence.' },
        { t: 'Write badly, on purpose', d: 'Twenty minutes, no deleting. The group reads only what you choose to show.' },
        { t: 'Cut a third of it', d: 'We take one page and shorten it together, line by line.' },
        { t: 'Read it aloud', d: 'The last evening is a reading. Friends are welcome to listen.' } ] },
      rows: { name: 'Details', title: 'How the **evenings** work', items: [
        { t: 'Eight people', d: 'Enough voices to disagree, few enough for everyone to be read.' },
        { t: 'Ninety minutes', d: 'Thirty for writing, sixty for talking about it.' },
        { t: 'Written notes', d: 'You get a page of comments from the teacher after each meeting.' } ] },
      ticket: { chapter: 'Seat', name: 'One seat in **the spring group**', points: ['Six live evenings', 'Notes on every draft', 'Recordings for thirty days'], price: '$180', unit: 'for all six weeks', action: go('Take a seat', 'mailto:hello@example.com'), note: 'Full refund until the second evening.' },
      faq: { chapter: 'Questions', title: 'People also **ask**', items: [
        { q: 'I have never written anything. Is that fine?', a: 'Yes. Half of every group is there for the first time.' },
        { q: 'What if I miss an evening?', a: 'You get the recording and can send your page by email.' } ] },
      close: { chapter: 'Start', title: 'Bring a memory. **Leave with a story.**', action: go('Take a seat') },
      bar: { title: 'Spring group', text: '$180', action: go('Take a seat') },
    },
    fa: {
      title: 'لنترن · دوره‌ی شش‌هفته‌ای نوشتن', description: 'قالبی سینمایی که در آن نور، ایستگاه به ایستگاه صفحه را می‌پیماید.',
      brand: { name: 'Lan**tern**' },
      open: { name: 'Lan**tern**', line: 'شش هفته، **یک داستان تمام‌شده**', text: 'یک گروه کوچک نوشتن که سه‌شنبه‌شب‌ها آنلاین جمع می‌شود.', action: go('یک صندلی بگیر') },
      path: { steps: [
        { t: 'جمله‌ی اول را پیدا کن', d: 'یک خاطره می‌آوری. آخر شب، آن خاطره یک جمله‌ی شروع دارد.' },
        { t: 'عمداً بد بنویس', d: 'بیست دقیقه بدون پاک کردن. گروه فقط چیزی را می‌خواند که خودت نشان بدهی.' },
        { t: 'یک‌سومش را بینداز دور', d: 'یک صفحه را با هم، خط به خط، کوتاه می‌کنیم.' },
        { t: 'بلند بخوانش', d: 'شب آخر، شب خواندن است. دوستانت هم می‌توانند گوش بدهند.' } ] },
      rows: { name: 'جزئیات', title: '**شب‌ها** چطور می‌گذرد', items: [
        { t: 'هشت نفر', d: 'آن‌قدر که نظرها فرق کند و آن‌قدر کم که نوبت همه برسد.' },
        { t: 'نود دقیقه', d: 'سی دقیقه نوشتن، شصت دقیقه حرف زدن درباره‌اش.' },
        { t: 'یادداشت کتبی', d: 'بعد از هر جلسه یک صفحه نظر از مدرس می‌گیری.' } ] },
      ticket: { chapter: 'صندلی', name: 'یک صندلی در **گروه بهار**', points: ['شش شب زنده', 'یادداشت روی هر پیش‌نویس', 'ضبط جلسه‌ها تا سی روز'], price: '۱۸۰ دلار', unit: 'برای هر شش هفته', action: go('یک صندلی بگیر', 'mailto:hello@example.com'), note: 'تا شب دوم، کل پول برمی‌گردد.' },
      faq: { chapter: 'سؤال‌ها', title: 'بقیه **پرسیده‌اند**', items: [
        { q: 'تا حالا هیچ‌چیز ننوشته‌ام. اشکالی دارد؟', a: 'نه. نصف هر گروه بار اولشان است.' },
        { q: 'اگر یک شب نرسم چه؟', a: 'ضبط جلسه را می‌گیری و صفحه‌ات را با ایمیل می‌فرستی.' } ] },
      close: { chapter: 'شروع', title: 'یک خاطره بیاور. **با یک داستان برو.**', action: go('یک صندلی بگیر') },
      bar: { title: 'گروه بهار', text: '۱۸۰ دلار', action: go('یک صندلی بگیر') },
    },
    ar: {
      title: 'لانترن · دورة كتابة من ستة أسابيع', description: 'قالب سينمائي ينتقل فيه الضوء من محطة إلى أخرى.',
      brand: { name: 'Lan**tern**' },
      open: { name: 'Lan**tern**', line: 'ستة أسابيع، **وقصة مكتملة**', text: 'مجموعة كتابة صغيرة تلتقي مساء كل ثلاثاء عبر الإنترنت.', action: go('احجز مقعدًا') },
      path: { steps: [
        { t: 'اعثر على الجملة الأولى', d: 'تأتي بذكرى، وفي نهاية الأمسية تصبح لها جملة افتتاحية.' },
        { t: 'اكتب بشكل سيئ، عمدًا', d: 'عشرون دقيقة بلا حذف. تقرأ المجموعة ما تختار أنت إظهاره فقط.' },
        { t: 'احذف ثلثها', d: 'نأخذ صفحة واحدة ونختصرها معًا سطرًا سطرًا.' },
        { t: 'اقرأها بصوت عالٍ', d: 'الأمسية الأخيرة للقراءة، وأصدقاؤك مرحّب بهم للاستماع.' } ] },
      rows: { name: 'التفاصيل', title: 'كيف تسير **الأمسيات**', items: [
        { t: 'ثمانية أشخاص', d: 'ما يكفي ليختلف الرأي، وما يقلّ ليُقرأ نص الجميع.' },
        { t: 'تسعون دقيقة', d: 'ثلاثون للكتابة وستون للحديث عنها.' },
        { t: 'ملاحظات مكتوبة', d: 'صفحة تعليقات من المدرّس بعد كل لقاء.' } ] },
      ticket: { chapter: 'المقعد', name: 'مقعد في **مجموعة الربيع**', points: ['ست أمسيات مباشرة', 'ملاحظات على كل مسودة', 'التسجيلات لمدة ثلاثين يومًا'], price: '١٨٠ دولارًا', unit: 'للأسابيع الستة', action: go('احجز مقعدًا', 'mailto:hello@example.com'), note: 'استرداد كامل حتى الأمسية الثانية.' },
      faq: { chapter: 'أسئلة', title: 'يسأل الناس **أيضًا**', items: [
        { q: 'لم أكتب شيئًا من قبل. هل يناسبني؟', a: 'نعم. نصف كل مجموعة يأتي للمرة الأولى.' },
        { q: 'ماذا لو فاتتني أمسية؟', a: 'يصلك التسجيل، ويمكنك إرسال صفحتك بالبريد.' } ] },
      close: { chapter: 'ابدأ', title: 'أحضر ذكرى. **وغادر بقصة.**', action: go('احجز مقعدًا') },
      bar: { title: 'مجموعة الربيع', text: '١٨٠ دولارًا', action: go('احجز مقعدًا') },
    },
  }),

  film('night', { template: 'night', scene: 'moon', hours: [1350, 1860] }, {
    en: {
      title: 'Still · for people who lie awake', description: 'A film template that runs from late evening to first light, with the clock in view.',
      brand: { name: 'St**ill**' },
      open: { name: 'St**ill**', line: 'For the hour **you cannot sleep**', text: 'A small lamp for the bedside. It breathes slowly, and you follow.', action: go('Order the lamp') },
      shots: [
        { name: 'Lying awake', title: 'You do not have to **try harder**', text: 'The light rises for four seconds and falls for six. That is all it asks of you.' },
        { name: 'Asleep', title: 'When you stop watching, **it goes out**', text: 'It dims a little with every breath until the room is dark.' },
      ],
      rows: { name: 'The lamp', title: 'One lamp, **no app**', items: [
        { t: 'No screen', d: 'Press it once to start. There is nothing to set up and nothing to update.' },
        { t: 'Warm light only', d: 'The colour of a candle, never blue.' },
        { t: 'Nine nights', d: 'On one charge, with a cable that fits everything else you own.' } ] },
      ticket: { chapter: 'Price', name: 'The Still **lamp**', points: ['Glazed clay, made in small batches', 'Two-year guarantee', 'Thirty nights to send it back'], price: '$95', unit: 'with shipping', action: go('Order the lamp', 'mailto:night@example.com') },
      close: { chapter: 'Morning', title: 'Good **morning**', text: 'It is on the bedside table, waiting for tonight.', action: go('Order the lamp') },
      bar: { title: 'Still lamp', text: '$95', action: go('Order the lamp') },
    },
    fa: {
      title: 'استیل · برای آن‌هایی که خوابشان نمی‌برد', description: 'قالبی سینمایی از آخر شب تا روشنی صبح، با ساعتی که همیشه پیداست.',
      brand: { name: 'St**ill**' },
      open: { name: 'St**ill**', line: 'برای ساعتی که **خوابت نمی‌برد**', text: 'چراغ کوچکی برای کنار تخت. آرام نفس می‌کشد و تو با او.', action: go('سفارش چراغ') },
      shots: [
        { name: 'بیدار', title: 'لازم نیست **بیشتر تلاش کنی**', text: 'نور چهار ثانیه بالا می‌آید و شش ثانیه پایین می‌رود. از تو فقط همین را می‌خواهد.' },
        { name: 'خواب', title: 'وقتی دیگر نگاهش نکنی، **خاموش می‌شود**', text: 'با هر نفس کمی کم‌نورتر می‌شود تا اتاق تاریک شود.' },
      ],
      rows: { name: 'چراغ', title: 'یک چراغ، **بدون اپلیکیشن**', items: [
        { t: 'بدون صفحه‌نمایش', d: 'یک بار فشارش بده تا شروع کند. نه تنظیمی دارد و نه به‌روزرسانی.' },
        { t: 'فقط نور گرم', d: 'به رنگ شمع؛ هیچ‌وقت آبی نمی‌شود.' },
        { t: 'نُه شب', d: 'با هر بار شارژ، و با همان کابلی که بقیه‌ی وسایلت دارند.' } ] },
      ticket: { chapter: 'قیمت', name: 'چراغ **Still**', points: ['سفال لعاب‌دار، در تعداد کم', 'دو سال ضمانت', 'سی شب فرصت برای پس دادن'], price: '۹۵ دلار', unit: 'با هزینه‌ی ارسال', action: go('سفارش چراغ', 'mailto:night@example.com') },
      close: { chapter: 'صبح', title: 'صبح **بخیر**', text: 'روی میز کنار تخت است و منتظر امشب.', action: go('سفارش چراغ') },
      bar: { title: 'چراغ Still', text: '۹۵ دلار', action: go('سفارش چراغ') },
    },
    ar: {
      title: 'ستيل · لمن لا يغلبه النوم', description: 'قالب سينمائي من آخر الليل حتى أول الضوء، والساعة ظاهرة دائمًا.',
      brand: { name: 'St**ill**' },
      open: { name: 'St**ill**', line: 'للساعة التي **لا يأتيك فيها النوم**', text: 'مصباح صغير بجانب السرير. يتنفس ببطء، وأنت معه.', action: go('اطلب المصباح') },
      shots: [
        { name: 'مستيقظ', title: 'لا داعي لأن **تبذل جهدًا أكبر**', text: 'يعلو الضوء أربع ثوانٍ ويهبط ستًا. هذا كل ما يطلبه منك.' },
        { name: 'نائم', title: 'حين تكفّ عن النظر إليه، **ينطفئ**', text: 'يخفت قليلًا مع كل نَفَس حتى تظلم الغرفة.' },
      ],
      rows: { name: 'المصباح', title: 'مصباح واحد، **بلا تطبيق**', items: [
        { t: 'بلا شاشة', d: 'اضغط مرة واحدة ليبدأ. لا إعدادات ولا تحديثات.' },
        { t: 'ضوء دافئ فقط', d: 'بلون الشمعة، ولا يتحول إلى الأزرق أبدًا.' },
        { t: 'تسع ليالٍ', d: 'بشحنة واحدة، وبالكابل نفسه الذي تستعمله لبقية أجهزتك.' } ] },
      ticket: { chapter: 'السعر', name: 'مصباح **Still**', points: ['طين مزجّج بكميات صغيرة', 'ضمان لعامين', 'ثلاثون ليلة لإرجاعه'], price: '٩٥ دولارًا', unit: 'مع الشحن', action: go('اطلب المصباح', 'mailto:night@example.com') },
      close: { chapter: 'الصباح', title: 'صباح **الخير**', text: 'إنه على الطاولة بجانب السرير، بانتظار الليلة.', action: go('اطلب المصباح') },
      bar: { title: 'مصباح Still', text: '٩٥ دولارًا', action: go('اطلب المصباح') },
    },
  }),

  film('subtitle', { template: 'subtitle', scene: 'scroll' }, {
    en: {
      title: 'Margin · a retreat for unfinished books', description: 'A widescreen film template with its words as subtitles and its features as end credits.',
      brand: { name: 'Mar**gin**' },
      open: { name: 'Mar**gin**', line: 'A quiet house for **unfinished books**', action: go('Ask for a room') },
      shots: [
        { name: 'Arrive', title: 'You have been on **chapter four** for a year.' },
        { name: 'Write', title: 'Here nobody asks **how it is going**.' },
        { name: 'Leave', title: 'Breakfast is at eight. **The rest of the day is yours.**' },
      ],
      rows: { name: 'Credits', title: 'With', items: [
        { t: 'Your room', d: 'a desk by the window and a door that closes' },
        { t: 'The library', d: 'open all night, no talking' },
        { t: 'Dinner', d: 'one long table, no reading aloud unless asked' },
        { t: 'The editor', d: 'one hour with you, on the day you choose' } ] },
      ticket: { chapter: 'Stay', name: 'Seven nights at **the house**', points: ['A private room', 'All meals', 'One hour with the editor'], price: '$720', unit: 'per week', action: go('Ask for a room', 'mailto:house@example.com') },
      close: { chapter: 'The end', title: 'Then one morning you write **“The end”**.', action: go('Ask for a room') },
      bar: { title: 'Seven nights', text: '$720', action: go('Ask for a room') },
    },
    fa: {
      title: 'مارجین · خانه‌ای برای کتاب‌های ناتمام', description: 'قالبی با قاب عریض سینما؛ متن‌ها زیرنویس‌اند و ویژگی‌ها تیتراژ پایانی.',
      brand: { name: 'Mar**gin**' },
      open: { name: 'Mar**gin**', line: 'خانه‌ی ساکتی برای **کتاب‌های ناتمام**', action: go('درخواست اتاق') },
      shots: [
        { name: 'رسیدن', title: 'یک سال است که در **فصل چهارم** مانده‌ای.' },
        { name: 'نوشتن', title: 'این‌جا کسی نمی‌پرسد **کتاب به کجا رسید**.' },
        { name: 'رفتن', title: 'صبحانه ساعت هشت است. **بقیه‌ی روز مال خودت.**' },
      ],
      rows: { name: 'تیتراژ', title: 'با حضور', items: [
        { t: 'اتاق تو', d: 'یک میز کنار پنجره و دری که بسته می‌شود' },
        { t: 'کتابخانه', d: 'تمام شب باز، بدون حرف زدن' },
        { t: 'شام', d: 'یک میز بلند؛ تا نخواهند، کسی بلند نمی‌خواند' },
        { t: 'ویراستار', d: 'یک ساعت با تو، در روزی که خودت انتخاب کنی' } ] },
      ticket: { chapter: 'اقامت', name: 'هفت شب در **این خانه**', points: ['اتاق خصوصی', 'همه‌ی وعده‌های غذا', 'یک ساعت با ویراستار'], price: '۷۲۰ دلار', unit: 'برای یک هفته', action: go('درخواست اتاق', 'mailto:house@example.com') },
      close: { chapter: 'پایان', title: 'و یک روز صبح می‌نویسی: **«پایان»**.', action: go('درخواست اتاق') },
      bar: { title: 'هفت شب', text: '۷۲۰ دلار', action: go('درخواست اتاق') },
    },
    ar: {
      title: 'مارجن · بيت للكتب غير المكتملة', description: 'قالب بشاشة سينمائية عريضة: الكلام ترجمة أسفل الصورة والمزايا شارة ختام.',
      brand: { name: 'Mar**gin**' },
      open: { name: 'Mar**gin**', line: 'بيت هادئ **للكتب غير المكتملة**', action: go('اطلب غرفة') },
      shots: [
        { name: 'الوصول', title: 'أنت في **الفصل الرابع** منذ عام.' },
        { name: 'الكتابة', title: 'هنا لا يسألك أحد **إلى أين وصلت**.' },
        { name: 'المغادرة', title: 'الفطور في الثامنة. **وبقية اليوم لك.**' },
      ],
      rows: { name: 'الشارة', title: 'بمشاركة', items: [
        { t: 'غرفتك', d: 'مكتب بجانب النافذة وباب يُغلق' },
        { t: 'المكتبة', d: 'مفتوحة طوال الليل، بلا كلام' },
        { t: 'العشاء', d: 'طاولة طويلة واحدة، ولا قراءة بصوت عالٍ إلا بطلب' },
        { t: 'المحرّر', d: 'ساعة معك في اليوم الذي تختاره' } ] },
      ticket: { chapter: 'الإقامة', name: 'سبع ليالٍ في **البيت**', points: ['غرفة خاصة', 'جميع الوجبات', 'ساعة مع المحرّر'], price: '٧٢٠ دولارًا', unit: 'للأسبوع', action: go('اطلب غرفة', 'mailto:house@example.com') },
      close: { chapter: 'النهاية', title: 'ثم تكتب ذات صباح: **«النهاية»**.', action: go('اطلب غرفة') },
      bar: { title: 'سبع ليالٍ', text: '٧٢٠ دولارًا', action: go('اطلب غرفة') },
    },
  }),

  film('archive', { template: 'archive', scene: 'hall' }, {
    en: {
      title: 'Stacks · a library that answers', description: 'A film template that walks an endless hall until one tablet lights up.',
      brand: { name: 'Sta**cks**' },
      open: { name: 'Sta**cks**', line: 'Ask the shelf, **not the search box**', text: 'A private library with librarians who read what you are looking for.', action: go('Become a member') },
      shots: [
        { name: 'The hall', title: 'Everything is here, **which is the problem**' },
        { name: 'The answer', title: 'You ask once. **One page comes back.**', text: 'A librarian sends the passage, the book it came from, and where it stands on the shelf.' },
      ],
      rows: { name: 'The shelves', title: 'What is on **the shelves**', items: [
        { t: 'Maps', d: 'City plans, sea charts and hand-drawn routes.' },
        { t: 'Letters', d: 'Correspondence, sorted by who was answering whom.' },
        { t: 'Recipes', d: 'From court kitchens to the backs of envelopes.' },
        { t: 'Lost trades', d: 'Manuals for jobs nobody does any more.' } ] },
      ticket: { chapter: 'Join', name: 'A reader’s **card**', points: ['Ten questions a month', 'Copies of every page we find', 'The reading room, any weekday'], price: '$28', unit: 'per month', action: go('Become a member', 'mailto:desk@example.com') },
      close: { chapter: 'Ask', title: 'What are you **looking for**?', action: go('Ask a librarian', 'mailto:desk@example.com') },
      bar: { title: 'Reader’s card', text: '$28 a month', action: go('Become a member') },
    },
    fa: {
      title: 'استکس · کتابخانه‌ای که جواب می‌دهد', description: 'قالبی سینمایی که در تالاری بی‌انتها راه می‌رود تا یک لوح روشن شود.',
      brand: { name: 'Sta**cks**' },
      open: { name: 'Sta**cks**', line: 'از قفسه بپرس، **نه از جعبه‌ی جستجو**', text: 'کتابخانه‌ای خصوصی، با کتابدارهایی که دنبال جواب تو می‌خوانند.', action: go('عضو شو') },
      shots: [
        { name: 'تالار', title: 'همه‌چیز این‌جاست، **و مشکل همین است**' },
        { name: 'جواب', title: 'یک بار می‌پرسی. **یک صفحه برمی‌گردد.**', text: 'کتابدار همان بخش را می‌فرستد، با نام کتاب و جایش در قفسه.' },
      ],
      rows: { name: 'قفسه‌ها', title: 'در **قفسه‌ها** چیست', items: [
        { t: 'نقشه‌ها', d: 'نقشه‌ی شهرها، دریاها و مسیرهایی که با دست کشیده‌اند.' },
        { t: 'نامه‌ها', d: 'به ترتیب این‌که چه کسی به چه کسی جواب داده است.' },
        { t: 'دستورهای آشپزی', d: 'از آشپزخانه‌ی دربار تا پشت پاکت نامه.' },
        { t: 'شغل‌های گم‌شده', d: 'راهنمای کارهایی که دیگر کسی انجام نمی‌دهد.' } ] },
      ticket: { chapter: 'عضویت', name: 'کارت **خواننده**', points: ['ماهی ده سؤال', 'کپی هر صفحه‌ای که پیدا کنیم', 'سالن مطالعه در همه‌ی روزهای کاری'], price: '۲۸ دلار', unit: 'در ماه', action: go('عضو شو', 'mailto:desk@example.com') },
      close: { chapter: 'بپرس', title: 'دنبال **چه می‌گردی؟**', action: go('از کتابدار بپرس', 'mailto:desk@example.com') },
      bar: { title: 'کارت خواننده', text: 'ماهی ۲۸ دلار', action: go('عضو شو') },
    },
    ar: {
      title: 'ستاكس · مكتبة تجيب', description: 'قالب سينمائي يسير في قاعة بلا نهاية حتى يضيء لوح واحد.',
      brand: { name: 'Sta**cks**' },
      open: { name: 'Sta**cks**', line: 'اسأل الرف، **لا مربع البحث**', text: 'مكتبة خاصة، بأمناء يقرؤون بحثًا عمّا تريد.', action: go('انضم إلينا') },
      shots: [
        { name: 'القاعة', title: 'كل شيء هنا، **وهذه هي المشكلة**' },
        { name: 'الجواب', title: 'تسأل مرة. **فتعود إليك صفحة واحدة.**', text: 'يرسل الأمين المقطع واسم الكتاب ومكانه على الرف.' },
      ],
      rows: { name: 'الرفوف', title: 'ماذا على **الرفوف**', items: [
        { t: 'خرائط', d: 'مخططات مدن وبحار ومسارات مرسومة باليد.' },
        { t: 'رسائل', d: 'مرتبة بحسب من كان يجيب من.' },
        { t: 'وصفات', d: 'من مطابخ القصور إلى ظهور المظاريف.' },
        { t: 'مهن مفقودة', d: 'أدلة لأعمال لم يعد أحد يمارسها.' } ] },
      ticket: { chapter: 'العضوية', name: 'بطاقة **قارئ**', points: ['عشرة أسئلة في الشهر', 'نسخة من كل صفحة نجدها', 'قاعة القراءة في أيام العمل'], price: '٢٨ دولارًا', unit: 'شهريًا', action: go('انضم إلينا', 'mailto:desk@example.com') },
      close: { chapter: 'اسأل', title: 'عمّ **تبحث؟**', action: go('اسأل أمين المكتبة', 'mailto:desk@example.com') },
      bar: { title: 'بطاقة قارئ', text: '٢٨ دولارًا شهريًا', action: go('انضم إلينا') },
    },
  }),

  film('machine', { template: 'machine', scene: 'rings' }, {
    en: {
      title: 'Orrery · a desk instrument', description: 'A film template where the visitor turns the mechanism by hand.',
      brand: { name: 'Orr**ery**' }, labels: { dial: 'Turn it yourself' },
      open: { name: 'Orr**ery**', line: 'Four rings, **one alignment a day**', text: 'A brass instrument for the desk. It does one thing, very slowly.', action: go('Reserve one') },
      path: { name: 'How it works', title: 'How it **finds noon**', steps: [
        { t: 'You wind it on Monday', d: 'Twelve turns of the key keep it going for eight days.' },
        { t: 'The rings drift apart', d: 'Each one runs at its own pace, so no two mornings look alike.' },
        { t: 'At noon they line up', d: 'For about a minute all four rings share one plane.' } ] },
      shots: [ { name: 'The heart', title: 'The stone in the middle **never moves**', text: 'It is the only part that is not brass.' } ],
      ticket: { chapter: 'Price', name: 'Orrery **No. 4**', points: ['Solid brass, lapis centre', 'Repairable with one screwdriver', 'Numbered and signed'], price: '$1,250', unit: 'one per person', action: go('Reserve one', 'mailto:bench@example.com') },
      close: { chapter: 'Reserve', title: 'Give the desk **a slower clock**', action: go('Reserve one') },
      bar: { title: 'Orrery No. 4', text: '$1,250', action: go('Reserve one') },
    },
    fa: {
      title: 'اورری · دستگاهی برای روی میز', description: 'قالبی سینمایی که بازدیدکننده در آن سازوکار را با دست می‌چرخاند.',
      brand: { name: 'Orr**ery**' }, labels: { dial: 'خودت بچرخان' },
      open: { name: 'Orr**ery**', line: 'چهار حلقه، **روزی یک هم‌راستایی**', text: 'یک دستگاه برنجی برای روی میز. فقط یک کار می‌کند، خیلی آرام.', action: go('یکی رزرو کن') },
      path: { name: 'طرز کار', title: 'چطور **ظهر را پیدا می‌کند**', steps: [
        { t: 'دوشنبه کوکش می‌کنی', d: 'دوازده دور کلید، هشت روز راهش می‌برد.' },
        { t: 'حلقه‌ها از هم دور می‌شوند', d: 'هرکدام با سرعت خودش می‌چرخد؛ برای همین هیچ دو صبحی شبیه هم نیست.' },
        { t: 'ظهر، در یک خط می‌ایستند', d: 'حدود یک دقیقه هر چهار حلقه در یک صفحه قرار می‌گیرند.' } ] },
      shots: [ { name: 'قلب دستگاه', title: 'سنگ وسط **هیچ‌وقت تکان نمی‌خورد**', text: 'تنها قطعه‌ای است که از برنج نیست.' } ],
      ticket: { chapter: 'قیمت', name: 'اورری **شماره‌ی ۴**', points: ['برنج یک‌تکه با سنگ لاجورد', 'تعمیر با یک پیچ‌گوشتی', 'شماره‌دار و امضاشده'], price: '۱٬۲۵۰ دلار', unit: 'هر نفر یکی', action: go('یکی رزرو کن', 'mailto:bench@example.com') },
      close: { chapter: 'رزرو', title: 'به میزت **ساعتی آرام‌تر** بده', action: go('یکی رزرو کن') },
      bar: { title: 'اورری شماره‌ی ۴', text: '۱٬۲۵۰ دلار', action: go('یکی رزرو کن') },
    },
    ar: {
      title: 'أوريري · أداة للمكتب', description: 'قالب سينمائي يدير فيه الزائر الآلية بيده.',
      brand: { name: 'Orr**ery**' }, labels: { dial: 'أدِرها بنفسك' },
      open: { name: 'Orr**ery**', line: 'أربع حلقات، **واصطفاف واحد كل يوم**', text: 'أداة نحاسية للمكتب. تفعل شيئًا واحدًا، ببطء شديد.', action: go('احجز واحدة') },
      path: { name: 'طريقة العمل', title: 'كيف **تجد الظهيرة**', steps: [
        { t: 'تملؤها يوم الاثنين', d: 'اثنتا عشرة لفة للمفتاح تكفيها ثمانية أيام.' },
        { t: 'تتباعد الحلقات', d: 'لكل واحدة سرعتها، فلا يتشابه صباحان.' },
        { t: 'عند الظهر تصطف', d: 'لنحو دقيقة تجتمع الحلقات الأربع في مستوى واحد.' } ] },
      shots: [ { name: 'القلب', title: 'الحجر في الوسط **لا يتحرك أبدًا**', text: 'وهو القطعة الوحيدة التي ليست من النحاس.' } ],
      ticket: { chapter: 'السعر', name: 'أوريري **رقم ٤**', points: ['نحاس مصمت وقلب من اللازورد', 'تُصلح بمفك واحد', 'مرقّمة وموقّعة'], price: '١٬٢٥٠ دولارًا', unit: 'واحدة لكل شخص', action: go('احجز واحدة', 'mailto:bench@example.com') },
      close: { chapter: 'الحجز', title: 'امنح مكتبك **ساعة أبطأ**', action: go('احجز واحدة') },
      bar: { title: 'أوريري رقم ٤', text: '١٬٢٥٠ دولارًا', action: go('احجز واحدة') },
    },
  }),
];
