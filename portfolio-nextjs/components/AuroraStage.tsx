'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AuroraStage({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blobs = stage.querySelectorAll<HTMLElement>('.ab');
      blobs.forEach((blob, idx) => {
        const depth = (idx % 2 === 0 ? 1 : -1) * (18 + idx * 8);
        gsap.to(blob, {
          yPercent: depth,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={stageRef} id={id} data-theme="black" className={`aurora-stage ${className}`}>
      <div className="aurora-field" aria-hidden="true">
        <div className="ab ab--1" />
        <div className="ab ab--2" />
        <div className="ab ab--3" />
        <div className="ab ab--4" />
        <div className="ab ab--5" />
        <div className="ab ab--6" />
      </div>
      <div className="hero__grain" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
