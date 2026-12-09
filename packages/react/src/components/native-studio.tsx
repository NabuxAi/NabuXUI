import { useState, type CSSProperties } from 'react';
export type StudioMode = 'slide' | 'easing' | 'vector';
export interface NativeStudioProps { mode?: StudioMode; accent?: string; labels?: [string,string,string]; }
const curves=['linear','ease-out','cubic-bezier(.34,1.56,.64,1)'];
const names=['Linear','Ease out','Spring'];
const paths=['M10 110V10h25l50 62V10h25v100H85L35 48v62Z','M60 5 115 60 60 115 5 60ZM60 30 30 60 60 90 90 60Z','M10 10h100v100H10ZM35 35v50h50V35Z'];
export function NativeStudio({mode='slide',accent='#b99a60',labels=['Clarity.','Craft.','Momentum.']}:NativeStudioProps){
 const [step,setStep]=useState(0),[duration,setDuration]=useState(900),[end,setEnd]=useState(false),[color,setColor]=useState(accent);
 const style={'--studio-accent':color,'--studio-duration':duration+'ms'} as CSSProperties;
 return <section className="nx-studio-demo" style={style} data-end={end}>
 {mode==='slide' ? <><div className="nx-studio-slide"><small>{step+1} / 3</small><strong aria-live="polite">{labels[step]}</strong><div className="nx-studio-progress"><i style={{width:(step+1)*100/3+'%'}}/></div></div><div className="nx-studio-controls"><button type="button" onClick={()=>setStep((step+2)%3)}>Previous</button><button type="button" onClick={()=>setStep((step+1)%3)}>Next</button></div></> :
 mode==='easing' ? <>{curves.map((c,i)=><div className="nx-studio-lane" key={c}><small>{names[i]}</small><span><i style={{'--studio-ease':c} as CSSProperties}/></span></div>)}<div className="nx-studio-controls"><label>Duration <input type="range" min={200} max={2400} step={50} value={duration} onChange={e=>setDuration(+e.target.value)}/><output>{duration} ms</output></label><button type="button" onClick={()=>setEnd(!end)}>Compare</button></div></> :
 <><div className="nx-studio-vector"><svg viewBox="0 0 120 120" width="144" height="144" aria-label="Vector mark"><path d={paths[step]} fill={color} fillRule="evenodd"/></svg></div><div className="nx-studio-controls"><button type="button" onClick={()=>setStep((step+1)%3)}>Next mark</button><label>Color <input type="color" value={color} onChange={e=>setColor(e.target.value)}/></label></div></>}
 </section>;
}

