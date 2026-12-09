import { useEffect, useRef } from 'react';
import { mountNativeStudio, type NativeStudioOptions } from '@nabuxai/ui-core';
export type NativeStudioV2Props = NativeStudioOptions;
export function NativeStudioV2({mode, locale, accent}: NativeStudioV2Props) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => { if(host.current) return mountNativeStudio(host.current,{mode,locale,accent}); }, [mode,locale,accent]);
  return <div ref={host} />;
}
