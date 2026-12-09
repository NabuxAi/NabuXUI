<script lang="ts">
let {mode='slide',accent='#b99a60',labels=['Clarity.','Craft.','Momentum.']}:{mode?:'slide'|'easing'|'vector';accent?:string;labels?:[string,string,string]}=$props();
let step=$state(0),duration=$state(900),end=$state(false),color=$state(accent);
const curves=['linear','ease-out','cubic-bezier(.34,1.56,.64,1)'],names=['Linear','Ease out','Spring'];
const paths=['M10 110V10h25l50 62V10h25v100H85L35 48v62Z','M60 5 115 60 60 115 5 60ZM60 30 30 60 60 90 90 60Z','M10 10h100v100H10ZM35 35v50h50V35Z'];
</script>
<section class="nx-studio-demo" style:--studio-accent={color} style:--studio-duration={duration+'ms'} data-end={end}>
{#if mode==='slide'}<div class="nx-studio-slide"><small>{step+1} / 3</small><strong aria-live="polite">{labels[step]}</strong><div class="nx-studio-progress"><i style:width={(step+1)*100/3+'%'}></i></div></div><div class="nx-studio-controls"><button type="button" onclick={()=>step=(step+2)%3}>Previous</button><button type="button" onclick={()=>step=(step+1)%3}>Next</button></div>
{:else if mode==='easing'}{#each curves as c,i}<div class="nx-studio-lane"><small>{names[i]}</small><span><i style:--studio-ease={c}></i></span></div>{/each}<div class="nx-studio-controls"><label>Duration <input type="range" min="200" max="2400" step="50" bind:value={duration}><output>{duration} ms</output></label><button type="button" onclick={()=>end=!end}>Compare</button></div>
{:else}<div class="nx-studio-vector"><svg viewBox="0 0 120 120" width="144" height="144" aria-label="Vector mark"><path d={paths[step]} fill={color} fill-rule="evenodd"/></svg></div><div class="nx-studio-controls"><button type="button" onclick={()=>step=(step+1)%3}>Next mark</button><label>Color <input type="color" bind:value={color}></label></div>{/if}
</section>

