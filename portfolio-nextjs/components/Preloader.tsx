'use client';

import { useEffect, useState } from 'react';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

const BRAND_TEXT = 'HAFIZ RIZWAN';

export default function Preloader() {
  const { setPreloaderDone } = useSmoothScroll();
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPreloaderDone(true);
      setHidden(true);
      return;
    }

    const rafStart = requestAnimationFrame(() => {
      setActive(true);
    });

    const startTime = performance.now();
    const duration = 850;
    let rafProgress = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Cubic ease-out progress feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafProgress = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        setPreloaderDone(true);
      }
    };

    rafProgress = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setHidden(true);
    }, duration + 900);

    return () => {
      cancelAnimationFrame(rafStart);
      cancelAnimationFrame(rafProgress);
      window.clearTimeout(hideTimer);
    };
  }, [setPreloaderDone]);

  if (hidden) return null;

  return (
    <div
      className={`preloader ${active ? 'is-active' : ''} ${leaving ? 'is-leaving' : ''}`}
      aria-hidden={leaving}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
        <span>[FOLIO-2026.HR]</span>
        <span className="flex items-center gap-2">
          <span className="loader-drop" aria-hidden="true" />
          <span>INITIALIZING SYSTEMS</span>
        </span>
      </div>

      <div className="my-auto flex flex-col items-start gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FD9800]">
          Founding DevOps Engineer &amp; Full-Stack Software Engineer
        </p>
        <div
          className="text-4xl font-extrabold uppercase tracking-[-0.055em] text-[#F6F5F1] sm:text-6xl md:text-7xl lg:text-8xl"
          aria-label={BRAND_TEXT}
        >
          {BRAND_TEXT.split('').map((char, index) => (
            <span key={index} className="preloader__char-wrap">
              <span
                className="preloader__char"
                style={{ transitionDelay: `${index * 28}ms` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            </span>
          ))}
          <span className="preloader__char-wrap">
            <span
              className="preloader__char text-[#FD9800]"
              style={{ transitionDelay: `${BRAND_TEXT.length * 28}ms` }}
            >
              .
            </span>
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
          <span className="text-white/55">AWS · TERRAFORM · CI/CD · FULL-STACK</span>
          <span className="tabular-nums text-[#FD9800]">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#FD9800] transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
