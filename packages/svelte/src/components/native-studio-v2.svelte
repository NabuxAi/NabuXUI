<script lang="ts">
 import { mountNativeStudio, type NativeStudioOptions } from '@nabuxai/ui-core';
 let {mode,locale,accent}: NativeStudioOptions = $props();
 let host: HTMLDivElement;
 $effect(()=>{if(host)return mountNativeStudio(host,{mode,locale,accent});});
</script>
<div bind:this={host}></div>
