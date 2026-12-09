<script setup lang="ts">
import {ref} from 'vue';
const props=withDefaults(defineProps<{mode?:'slide'|'easing'|'vector';accent?:string;labels?:[string,string,string]}>(),{mode:'slide',accent:'#b99a60',labels:()=>['Clarity.','Craft.','Momentum.']});
const step=ref(0),duration=ref(900),end=ref(false),color=ref(props.accent);
const curves=['linear','ease-out','cubic-bezier(.34,1.56,.64,1)'],names=['Linear','Ease out','Spring'];
const paths=['M10 110V10h25l50 62V10h25v100H85L35 48v62Z','M60 5 115 60 60 115 5 60ZM60 30 30 60 60 90 90 60Z','M10 10h100v100H10ZM35 35v50h50V35Z'];
</script>
<template><section class="nx-studio-demo" :style="{'--studio-accent':color,'--studio-duration':duration+'ms'}" :data-end="end">
<template v-if="mode==='slide'"><div class="nx-studio-slide"><small>{{step+1}} / 3</small><strong aria-live="polite">{{labels[step]}}</strong><div class="nx-studio-progress"><i :style="{width:(step+1)*100/3+'%'}"/></div></div><div class="nx-studio-controls"><button type="button" @click="step=(step+2)%3">Previous</button><button type="button" @click="step=(step+1)%3">Next</button></div></template>
<template v-else-if="mode==='easing'"><div v-for="(c,i) in curves" :key="c" class="nx-studio-lane"><small>{{names[i]}}</small><span><i :style="{'--studio-ease':c}"/></span></div><div class="nx-studio-controls"><label>Duration <input type="range" min="200" max="2400" step="50" v-model.number="duration"><output>{{duration}} ms</output></label><button type="button" @click="end=!end">Compare</button></div></template>
<template v-else><div class="nx-studio-vector"><svg viewBox="0 0 120 120" width="144" height="144" aria-label="Vector mark"><path :d="paths[step]" :fill="color" fill-rule="evenodd"/></svg></div><div class="nx-studio-controls"><button type="button" @click="step=(step+1)%3">Next mark</button><label>Color <input type="color" v-model="color"></label></div></template>
</section></template>

