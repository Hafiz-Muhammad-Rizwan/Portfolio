'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollingButton from '@/components/RollingButton';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

const dialItems = [
  {
    index: '01',
    shortLabel: 'Sevteq AWS',
    title: 'Sevteq AWS Infrastructure',
    subtitle: 'Founding DevOps · Cloud Cost & Security',
    description:
      'Replaced NAT Gateways with chained PrivateLink VPC endpoints across ECS Fargate private subnets, cutting AWS spend by 40% alongside zero-downtime GitLab CI/CD and AWS WAF JA3 bot defense.',
    stack: ['AWS ECS Fargate', 'Terraform', 'PrivateLink', 'WAF & JA3', 'GitLab CI'],
    href: '#experience',
  },
  {
    index: '02',
    shortLabel: 'Smart Analyzer',
    title: 'Smart Product Analyzer',
    subtitle: 'Applied NLP · Transformer Inference',
    description:
      'Combats analysis paralysis by deploying a fine-tuned RoBERTa transformer pipeline with NLTK preprocessing to instantly classify product reviews into clear sentiment signals.',
    stack: ['Python', 'NLP', 'NLTK', 'RoBERTa'],
    href: '#projects',
  },
  {
    index: '03',
    shortLabel: 'Banking App',
    title: 'Full-Stack Banking App',
    subtitle: 'Concurrent FinTech · ACID Locking',
    description:
      'A secure financial platform ensuring strict data integrity during concurrent transfers using row-level database locking and a Spring Boot transactional backend paired with Flutter.',
    stack: ['Flutter', 'Spring Boot', 'Provider', 'MySQL'],
    href: '#projects',
  },
  {
    index: '04',
    shortLabel: 'Roomatch Pk',
    title: 'Roomatch Pk',
    subtitle: 'Marketplace · Student Housing',
    description:
      'A cross-platform accommodation marketplace connecting students with verified hosts, complete with real-time booking workflows and a Next.js + MongoDB administrative suite.',
    stack: ['Flutter', 'Dart', 'MongoDB', 'Next.js'],
    href: '#projects',
  },
  {
    index: '05',
    shortLabel: 'Cloud Network',
    title: 'Professional Networking Platform',
    subtitle: 'Multi-Tier VPC · Automated Pipelines',
    description:
      'Full-stack networking platform deployed across isolated AWS public/private VPC subnets with automated multi-tier delivery driven by GitLab CI/CD pipelines.',
    stack: ['AWS VPC', 'DevOps', 'GitLab', 'CI/CD'],
    href: '#projects',
  },
  {
    index: '06',
    shortLabel: 'SmartVote',
    title: 'SmartVote CNIC System',
    subtitle: 'Civic Tech · Real-Time Booth Sync',
    description:
      'Replaces slow paper voter lists with instant CNIC verification at polling stations, preventing double voting by synchronizing citizen check-in state in real time.',
    stack: ['Flutter', 'Dart', 'Provider'],
    href: '#projects',
  },
];

export default function RotaryWheelShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dialRotation, setDialRotation] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const ticks = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const angle = (i * 6 * Math.PI) / 180;
        const isMajor = i % 10 === 0;
        const rInner = isMajor ? 168 : 175;
        const rOuter = 186;
        return {
          id: i,
          x1: Number((200 + rInner * Math.cos(angle)).toFixed(2)),
          y1: Number((200 + rInner * Math.sin(angle)).toFixed(2)),
          x2: Number((200 + rOuter * Math.cos(angle)).toFixed(2)),
          y2: Number((200 + rOuter * Math.sin(angle)).toFixed(2)),
          isMajor,
        };
      }),
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const proxy = { deg: 0 };
          const maxDeg = -((dialItems.length - 1) * 60);

          const tween = gsap.to(proxy, {
            deg: maxDeg,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=1800',
              pin: true,
              scrub: 0.55,
              anticipatePin: 1,
              onUpdate: () => {
                setDialRotation(proxy.deg);
                const idx = Math.min(
                  dialItems.length - 1,
                  Math.max(0, Math.round(-proxy.deg / 60))
                );
                setActiveIndex(idx);
              },
            },
          });

          stRef.current = tween.scrollTrigger || null;
          setIsPinned(true);
        }, section);

        return () => {
          stRef.current = null;
          setIsPinned(false);
          ctx.revert();
        };
      }
    );

    return () => mm.revert();
  }, []);

  const selectNode = (idx: number) => {
    const clamped = (idx + dialItems.length) % dialItems.length;
    setActiveIndex(clamped);

    const st = stRef.current;
    if (st) {
      const ratio = clamped / (dialItems.length - 1);
      const y = st.start + (st.end - st.start) * ratio;
      scrollTo(y, 0);
    } else {
      setDialRotation(-clamped * 60);
    }
  };

  const activeItem = dialItems[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="showcase-dial"
      data-theme="purple"
      className="relative overflow-hidden border-b border-white/15 py-20 lg:py-0"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:min-h-screen lg:grid-cols-12 lg:px-10 lg:pt-[86px] lg:pb-10">
        {/* Left Column — Active Project Details */}
        <div className="lg:col-span-5">
          <div className="mb-5 flex items-center justify-between border-b border-white/20 pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F6F5F1]/80">
              04 // ROTARY DIAL SHOWCASE
            </span>
            <span className="tabular-nums font-mono text-sm font-bold text-[#FD9800]">
              {activeItem.index} / 0{dialItems.length}
            </span>
          </div>

          <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FD9800]">
            {activeItem.subtitle}
          </p>

          <div key={activeItem.index} className="transition-opacity duration-300">
            <h2 className="section-heading text-3xl font-extrabold text-[#F6F5F1] sm:text-5xl">
              {activeItem.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F5F1]/85 sm:text-base">
              {activeItem.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeItem.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/25 bg-black/25 px-3 py-1 font-mono text-[11px] font-medium text-[#F6F5F1]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <RollingButton
              label="Explore Project"
              href={activeItem.href}
              variant="solid"
              size="sm"
              arrow="↓"
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectNode(activeIndex - 1)}
                aria-label="Previous domain on dial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-base text-[#F6F5F1] transition-colors hover:border-[#FD9800] hover:bg-[#FD9800] hover:text-[#1B1B1D]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => selectNode(activeIndex + 1)}
                aria-label="Next domain on dial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-base text-[#F6F5F1] transition-colors hover:border-[#FD9800] hover:bg-[#FD9800] hover:text-[#1B1B1D]"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Right Column — Interactive SVG / HTML Circular Dial */}
        <div className="flex items-center justify-center lg:col-span-7">
          <div className="relative aspect-square w-full max-w-[340px] sm:max-w-[480px]">
            {/* 9 o'clock Fixed Horizontal #FD9800 Indicator Bar + Glowing Orange Dot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 z-20 flex -translate-y-1/2 items-center"
            >
              <span
                className="h-3.5 w-3.5 rounded-full bg-[#FD9800]"
                style={{ boxShadow: '0 0 18px 4px rgba(253, 152, 0, 0.85)' }}
              />
              <span className="h-[2px] w-8 bg-[#FD9800] sm:w-12" />
            </div>

            {/* Rotating Concentric Rings & 60 Outer Degree Ticks */}
            <svg
              viewBox="0 0 400 400"
              className="h-full w-full"
              style={{
                transform: `rotate(${dialRotation}deg)`,
                transition: isPinned ? 'none' : 'transform 0.55s var(--ease-out)',
              }}
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="rgba(246, 245, 241, 0.22)"
                strokeWidth="1"
              />
              <circle
                cx="200"
                cy="200"
                r="142"
                fill="none"
                stroke="rgba(246, 245, 241, 0.18)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="200"
                cy="200"
                r="92"
                fill="rgba(0, 0, 0, 0.22)"
                stroke="rgba(253, 152, 0, 0.45)"
                strokeWidth="1.2"
              />
              {ticks.map((t) => (
                <line
                  key={t.id}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isMajor ? '#FD9800' : 'rgba(246, 245, 241, 0.3)'}
                  strokeWidth={t.isMajor ? 1.8 : 1}
                />
              ))}
            </svg>

            {/* Center Index Readout */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="tabular-nums text-5xl font-extrabold tracking-[-0.055em] text-[#F6F5F1] sm:text-6xl">
                {activeItem.index}
              </span>
              <span className="mt-1 max-w-[140px] font-mono text-[10px] uppercase tracking-[0.14em] text-[#FD9800]">
                {activeItem.shortLabel}
              </span>
            </div>

            {/* 6 Orbiting Pill Nodes */}
            <div
              className="absolute inset-0"
              style={{
                transform: `rotate(${dialRotation}deg)`,
                transition: isPinned ? 'none' : 'transform 0.55s var(--ease-out)',
              }}
            >
              {dialItems.map((item, idx) => {
                // Base angle places item 0 at 180deg (9 o'clock / left)
                const baseAngleRad = ((180 + idx * 60) * Math.PI) / 180;
                const radiusPct = 34;
                const leftPct = 50 + radiusPct * Math.cos(baseAngleRad);
                const topPct = 50 + radiusPct * Math.sin(baseAngleRad);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => selectNode(idx)}
                    aria-pressed={isActive}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: `translate(-50%, -50%) rotate(${-dialRotation}deg)`,
                      transition: isPinned
                        ? 'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease'
                        : 'transform 0.55s var(--ease-out), background-color 0.25s ease, color 0.25s ease',
                    }}
                    className={`absolute z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold shadow-lg sm:px-3 sm:py-1.5 sm:text-[11px] ${
                      isActive
                        ? 'border-[#FD9800] bg-white text-[#1B1B1D]'
                        : 'border-white/25 bg-[#171719]/85 text-[#F6F5F1] hover:border-[#FD9800]'
                    }`}
                  >
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-[#FD9800]' : 'text-[#FD9800]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
