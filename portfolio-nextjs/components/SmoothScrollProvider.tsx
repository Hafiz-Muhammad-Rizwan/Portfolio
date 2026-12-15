'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  preloaderDone: false,
  setPreloaderDone: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPreloaderDone(true);
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.095,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    } else {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  const scrollTo = (target: string | number | HTMLElement, offset = -74) => {
    if (target === '#about') {
      const irisSt = ScrollTrigger.getById('about-iris-wipe');
      if (irisSt) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(irisSt.end, { offset: 0 });
        } else {
          window.scrollTo({ top: irisSt.end, behavior: 'auto' });
        }
        return;
      }
    }

    if (target === '#showcase-dial' || target === '#experience') {
      offset = 0;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
      return;
    }

    if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: 'auto' });
      }
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target + offset, behavior: 'auto' });
    } else if (target instanceof HTMLElement) {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisInstance,
        preloaderDone,
        setPreloaderDone,
        scrollTo,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
