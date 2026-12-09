import { defineComponent, h, onMounted, onBeforeUnmount, ref, watch, type PropType } from 'vue';
import { mountNativeStudio, type NativeStudioMode } from '@nabuxai/ui-core';
export const NativeStudioV2 = defineComponent({
  name:'NativeStudioV2',props:{mode:{type:String as PropType<NativeStudioMode>,required:true},locale:{type:String as PropType<'en'|'fa'>,default:'en'},accent:String},
  setup(props){const host=ref<HTMLElement|null>(null);let cleanup:(()=>void)|undefined;
    function refresh(){cleanup?.();if(host.value)cleanup=mountNativeStudio(host.value,{mode:props.mode,locale:props.locale,accent:props.accent});}
    onMounted(refresh);watch(()=>[props.mode,props.locale,props.accent],refresh,{flush:'post'});onBeforeUnmount(()=>cleanup?.());return()=>h('div',{ref:host});}
});
