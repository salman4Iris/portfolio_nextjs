'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const LazyCursorEffect = dynamic(
  () => import('@/components/CursorEffect').then((module) => module.CursorEffect),
  { ssr: false }
);

export const DeferredCursorEffect = (): JSX.Element | null => {
  const [shouldLoad, setShouldLoad] = useState<boolean>(false);

  useEffect((): (() => void) | undefined => {
    const hasFinePointer: boolean = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion: boolean = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return undefined;
    }

    const timeoutId: number = window.setTimeout((): void => setShouldLoad(true), 1000);

    return (): void => window.clearTimeout(timeoutId);
  }, []);

  return shouldLoad ? <LazyCursorEffect /> : null;
};
