import { useState } from 'react';
import { CopyButton } from '@nabuxai/ui-react';
import { Section } from '../Section';
import { useTr } from '../lang';
import './spring-lab.css';

// Generated once with Motion 15.0.3. No spring runtime in the client bundle.
// [0, .25, .45, .6].map(bounce => spring({ duration: 800, bounce, keyframes: [0,1] }).toString())
// Retain only the evenly spaced linear() samples. Duration scales playback.
const curves: number[][] = [[0,0.0499,0.1594,0.2883,0.4152,0.5299,0.6282,0.7098,0.7758,0.8283,0.8694,0.9013,0.9258,0.9445,0.9586,0.9693,0.9772,0.9832,0.9876,0.9909,0.9933,0.9951,0.9964,0.9974,0.9981,0.9986,1],[0,0.0542,0.1797,0.3344,0.4905,0.6321,0.7511,0.8451,0.9152,0.9644,0.9967,1.0157,1.0253,1.0283,1.0273,1.024,1.0196,1.0152,1.0111,1.0076,1.0048,1.0027,1.0012,1.0002,0.9996,0.9993,1],[0,0.0863,0.2844,0.5187,0.7376,0.9123,1.0323,1.1,1.1252,1.1205,1.0984,1.0694,1.0407,1.0168,0.9996,0.9892,0.9846,0.9843,0.9866,0.9901,0.9939,0.9971,0.9995,1.0011,1.0018,1.002,1],[0,0.143,0.4599,0.8017,1.0684,1.2174,1.253,1.2083,1.125,1.0397,0.9757,0.942,0.9363,0.9497,0.9713,0.9925,1.0078,1.0153,1.0159,1.0121,1.0065,1.0013,0.9976,0.996,0.996,0.9971,1]];

export function SpringLab() {
  const tr = useTr();
  const [index, select] = useState(2);
  const [ms, duration] = useState(800);
  const [run, replay] = useState(0);
  const names = [tr('آرام','Calm'),tr('نرم','Soft'),tr('جهشی','Pop'),tr('کشسان','Elastic')];
  const samples = curves[index]!;
  const easing = 'linear(' + samples.join(', ') + ')';
  const points = samples.map((y,i) => (10 + 340*i/(samples.length-1)) + ',' + (140-96*y)).join(' ');
  const css = `@keyframes nx-rise {
  from { transform: translateY(64px); }
  to { transform: translateY(0); }
}
@media (prefers-reduced-motion: no-preference) {
  .nx-rise {
    animation: nx-rise ${ms}ms ease-out;
    animation-timing-function: ${easing};
  }
}`;
  return (
    <Section id="spring-lab" eyebrow={tr('حرکت','Motion')} title={tr('آزمایشگاه فنر','Spring lab')}
      description={tr('حس حرکت و مدت آن را انتخاب کنید. برای اجرای کد روی عنصر، کلاس nx-rise را اضافه کنید.','Choose a curve and duration. Apply the copied CSS with the nx-rise class.')}>
      <div className="sc-spring">
        <div className="sc-spring-stage" dir="ltr" aria-hidden="true">
          <svg viewBox="0 0 360 156" fill="none">
            <path d="M10 44H350 M10 140H350" stroke="#ffffff66" strokeDasharray="4 5"/>
            <polygon points={'10,140 '+points+' 350,140'} fill="#68dfed19"/>
            <polyline points={points} stroke="#73f4de" strokeWidth="3" strokeLinejoin="round"/>
            <circle cx="350" cy="44" r="5" fill="white"/>
          </svg>
          <span key={index+'-'+ms+'-'+run} style={{ animationDuration: ms+'ms', animationTimingFunction: easing }}>✦</span>
        </div>
        <div className="sc-spring-panel">
          <div role="group" aria-label={tr('نوع فنر','Spring type')}>
            {names.map((name,i)=><button key={i} type="button" aria-pressed={index===i} onClick={()=>select(i)}>{name}</button>)}
          </div>
          <label>{tr('مدت حرکت','Duration')} · <bdi dir="ltr">{ms} ms</bdi>
            <input dir="ltr" type="range" min="200" max="1600" step="50" value={ms}
              onChange={e=>duration(e.target.valueAsNumber)}/>
          </label>
          <div>
            <button className="sc-spring-replay" type="button" onClick={()=>replay(n=>n+1)}>{tr('پخش دوباره','Replay')}</button>
            <span className="sc-spring-still">{tr('کاهش حرکت فعال است','Reduced motion is on')}</span>
            <span dir="ltr">CSS</span><CopyButton value={css} size="sm"/>
          </div>
        </div>
      </div>
    </Section>
  );
}
