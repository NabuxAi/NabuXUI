/** Original NabuXUI studio controls; no third-party code or assets. */
export type NativeStudioMode = 'slides' | 'motion' | 'easing' | 'tabs' | 'brand';
export interface NativeStudioOptions { mode: NativeStudioMode; locale?: 'en' | 'fa'; accent?: string; }
export const studioModes = ['slides','motion','easing','tabs','brand'] as const;
export function normalizeStudioDuration(n: number): number { return Number.isFinite(n) ? Math.min(2400, Math.max(200, Math.round(n))) : 900; }
export function studioNext(index: number, count: number, delta = 1): number { return count > 0 ? ((index + delta) % count + count) % count : 0; }
export function studioAccent(s?: string): string { return s && /^#[\da-f]{6}$/i.test(s) ? s : '#b99a60'; }
/** Owns only children of the supplied host; returns idempotent cleanup. */
export function mountNativeStudio(host: HTMLElement, options: NativeStudioOptions): () => void {
 const fa = options.locale === 'fa'; const t = (en:string, f:string) => fa ? f : en;
 const doc = host.ownerDocument;
 const root = doc.createElement('section'); root.className='nx-native-studio'; root.dir=fa?'rtl':'ltr'; root.lang=fa?'fa':'en';
 root.style.setProperty('--ns-accent',studioAccent(options.accent));
 const el = <K extends keyof HTMLElementTagNameMap>(tag:K, cls='', value=''):HTMLElementTagNameMap[K] => { const n=doc.createElement(tag); n.className=cls; n.textContent=value; return n; };
 const listeners: Array<()=>void> = [];
 const listen = (node: EventTarget,type:string, fn:EventListener) => { node.addEventListener(type,fn); listeners.push(()=>node.removeEventListener(type,fn)); };
 const button=(label:string, fn:()=>void)=>{const n=el('button','ns-button',label); n.type='button'; listen(n,'click',fn); return n;};
 const header=el('header','ns-kicker','NABUX / NATIVE STUDIO'); root.append(header);
 const stage=el('div','ns-stage'); const controls=el('div','ns-controls'); root.append(stage,controls);
 let index=0, duration=900, playing=true;
 const speed=()=>{const label=el('label','ns-speed',t('Duration','مدت حرکت')); const slider=el('input'); slider.type='range'; slider.min='200'; slider.max='2400'; slider.step='50'; slider.value=String(duration); const out=el('output','',duration+' ms'); label.append(slider,out); controls.append(label); listen(slider,'input',()=>{duration=normalizeStudioDuration(Number(slider.value));root.style.setProperty('--ns-duration',duration+'ms');out.textContent=duration+' ms';});};
 const pause=()=>{const b=button(t('Pause','توقف'),()=>{playing=!playing;stage.dataset.paused=String(!playing);b.textContent=playing?t('Pause','توقف'):t('Play','پخش'); b.setAttribute('aria-pressed',String(!playing));});b.setAttribute('aria-pressed','false');controls.append(b);};
 if(options.mode==='slides'){
 const titles=[t('Clarity.','وضوح.'),t('Craft.','ظرافت.'),t('Momentum.','حرکت.')];const descriptions=[t('Find the essential.','اصل موضوع را پیدا کن.'),t('Make it tangible.','به ایده شکل بده.'),t('Move with purpose.','هدفمند حرکت کن.')];const no=el('small','ns-kicker'), h=el('h2'), p=el('p'), meter=el('progress');meter.max=3;stage.setAttribute('aria-live','polite');stage.append(no,h,p,meter);
 const render=()=>{no.textContent='0'+(index+1)+' / 03';h.textContent=titles[index];p.textContent=descriptions[index];meter.value=index+1;};controls.append(button(t('Previous','قبلی'),()=>{index=studioNext(index,3,-1);render();}),button(t('Next','بعدی'),()=>{index=studioNext(index,3);render();}));render();
 } else if(options.mode==='motion'){
 stage.classList.add('ns-motion-stage');stage.append(el('div','ns-orb'));speed();pause();
 } else if(options.mode==='easing'){
 stage.classList.add('ns-easing'); const lanes=[['Linear','linear'],['Ease out','cubic-bezier(.16,1,.3,1)'],['Spring','cubic-bezier(.34,1.56,.64,1)']];for(const [name,curve] of lanes){const row=el('div','ns-lane');const track=el('span','ns-track');const dot=el('i','ns-dot');track.style.setProperty('--ns-ease',curve);track.append(dot);row.append(el('span','',name),track);stage.append(row);}speed();controls.append(button(t('Compare','مقایسه'),()=>{index=1-index;stage.dataset.end=String(index===1);}));
 } else if(options.mode==='tabs'){
 const names=[t('Overview','نمای کلی'),t('Activity','فعالیت'),t('Settings','تنظیمات')]; const copy=[t('Everything in one place.','همه چیز در یک جا.'),t('Your latest changes.','آخرین تغییرات شما.'),t('Make it yours.','شخصی‌سازی کنید.')]; const tabs=el('div','ns-tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',t('Studio sections','بخش‌های استودیو'));const panel=el('div','ns-panel');panel.setAttribute('role','tabpanel');panel.tabIndex=0;const id='ns-'+Math.random().toString(36).slice(2);panel.id=id+'-panel';const buttons:HTMLButtonElement[]=[];const select=(i:number,focus=false)=>{index=i;buttons.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;});panel.setAttribute('aria-labelledby',buttons[i].id);panel.replaceChildren(el('h2','',names[i]),el('p','',copy[i]));tabs.style.setProperty('--ns-tab',String(i));if(focus)buttons[i].focus();};names.forEach((name,i)=>{const b=button(name,()=>select(i));b.id=id+'-'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls',panel.id);buttons.push(b);tabs.append(b);});listen(tabs,'keydown',(event)=>{const e=event as KeyboardEvent;const delta=(fa?-1:1)*(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0);if(delta||e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?2:studioNext(index,3,delta),true);}});stage.append(tabs,panel);select(0);
 } else if(options.mode==='brand'){
 const sw=el('div','ns-brand'); const mark=el('div','ns-mark','N');const reverse=el('div','ns-mark ns-reverse','N');sw.append(mark,reverse);stage.append(sw,el('h2','','NABU / X'));const label=el('label','ns-speed',t('Accent','رنگ برند'));const color=el('input');color.type='color';color.value=studioAccent(options.accent);const out=el('output','',color.value);label.append(color,out);controls.append(label);listen(color,'input',()=>{root.style.setProperty('--ns-accent',studioAccent(color.value));out.textContent=color.value;});
 }
 host.append(root);let disposed=false;return()=>{if(disposed)return;disposed=true;listeners.forEach(fn=>fn());root.remove();};
}
