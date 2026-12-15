'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: 'Years Experience', value: 2, suffix: '+' },
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Happy Clients', value: 2, suffix: '+' },
  { label: 'Awards Won', value: 2, suffix: '+' },
];

const FACET_COUNT = 24;

// Stylized dotted matrix world map (columns x rows = 36 x 16)
const MAP_ROWS = [
  '....................................',
  '....XXXXX..........XXXXXXXXX........',
  '...XXXXXXX.......XXXXXXXXXXXXX......',
  '..XXXXXXXXX.....XXXXXXXXXXXXXXX.....',
  '...XXXXXXXX....XXXXXXXXXXXXXXXXX....',
  '....XXXXXX......XXXXXX.XXXXXXXXX....',
  '.....XXXX........XXXX...XXXXXXX.....',
  '......XXX.........XX.....XXXXX......',
  '.......XXXX...............XXX.......',
  '.......XXXXXX.............XXXX......',
  '........XXXXX..............XXXX.....',
  '........XXXX................XX......',
  '.........XX.................XX......',
  '.........X..........................',
  '....................................',
  '....................................',
];

// Pakistan region approximate cell coordinates inside 36x16 matrix
const PIN_COL = 24;
const PIN_ROW = 5;

export default function About() {
  const wipeContainerRef = useRef<HTMLDivElement>(null);
  const polyGroupRef = useRef<SVGGElement>(null);
  const blackBackdropRef = useRef<HTMLDivElement>(null);
  const bioSectionRef = useRef<HTMLDivElement>(null);
  const [irisTheme, setIrisTheme] = useState<'black' | 'light'>('black');

  const facets = useMemo(() => {
    const radius = 170;
    return Array.from({ length: FACET_COUNT }, (_, i) => {
      const a1 = (i * 2 * Math.PI) / FACET_COUNT;
      const a2 = ((i + 1) * 2 * Math.PI) / FACET_COUNT;
      const mid = (a1 + a2) / 2;
      const x1 = Number((radius * Math.cos(a1)).toFixed(2));
      const y1 = Number((radius * Math.sin(a1)).toFixed(2));
      const x2 = Number((radius * Math.cos(a2)).toFixed(2));
      const y2 = Number((radius * Math.sin(a2)).toFixed(2));
      const cx = Number(((x1 + x2) / 3).toFixed(2));
      const cy = Number(((y1 + y2) / 3).toFixed(2));
      return {
        id: i,
        points: `0,0 ${x1},${y1} ${x2},${y2}`,
        fill: i % 2 === 0 ? '#FD9800' : '#F28C00',
        mid,
        cx,
        cy,
      };
    });
  }, []);

  useEffect(() => {
    const wipeEl = wipeContainerRef.current;
    const polyGroup = polyGroupRef.current;
    const backdrop = blackBackdropRef.current;
    const bioEl = bioSectionRef.current;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setIrisTheme('light');
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!wipeEl || !polyGroup || !backdrop) return;

      const ctx = gsap.context(() => {
        const shards = gsap.utils.toArray<SVGPolygonElement>(
          '.origami-shard',
          polyGroup
        );

        gsap.set(polyGroup, {
          scale: 0.025,
          transformOrigin: '50% 50%',
          svgOrigin: '0 0',
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'about-iris-wipe',
            trigger: wipeEl,
            start: 'top top',
            end: '+=1500',
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              const nextTheme = self.progress >= 0.42 ? 'light' : 'black';
              setIrisTheme((prev) => (prev === nextTheme ? prev : nextTheme));
            },
          },
        });

        // 1. Scale centered #FD9800 dot up into full 24-facet polygon
        tl.to(
          polyGroup,
          {
            scale: 1,
            duration: 0.35,
            ease: 'power2.inOut',
          },
          0
        );

        // 2. Fade pure #000 stage behind the polygon to expose #F6F5F1 About canvas
        tl.to(
          backdrop,
          {
            opacity: 0,
            duration: 0.2,
            ease: 'none',
          },
          0.34
        );

        // 3. Fracture & peel open the 24 triangular origami facets
        shards.forEach((shard, idx) => {
          const facet = facets[idx];
          const dx = Math.cos(facet.mid) * 145;
          const dy = Math.sin(facet.mid) * 145;
          const rot = (idx % 2 === 0 ? 1 : -1) * (28 + (idx % 5) * 9);

          tl.to(
            shard,
            {
              x: dx,
              y: dy,
              rotation: rot,
              scale: 0,
              opacity: 0,
              svgOrigin: `${facet.cx} ${facet.cy}`,
              duration: 0.55,
              ease: 'power2.in',
            },
            0.38 + (idx % 6) * 0.015
          );
        });
      }, wipeEl);

      // Animate bio & stat counters below
      let bioCtx: gsap.Context | null = null;
      if (bioEl) {
        bioCtx = gsap.context(() => {
          gsap.from('.about-reveal', {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: bioEl,
              start: 'top 80%',
              once: true,
            },
          });

          const counters = bioEl.querySelectorAll<HTMLElement>('[data-about-count]');
          counters.forEach((node) => {
            const target = Number(node.dataset.aboutCount || '0');
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 88%',
                once: true,
              },
              onUpdate: () => {
                node.textContent = String(Math.round(obj.val));
              },
            });
          });
        }, bioEl);
      }

      return () => {
        ctx.revert();
        if (bioCtx) bioCtx.revert();
      };
    });

    return () => mm.revert();
  }, [facets]);

  return (
    <section id="about-section" className="relative">
      {/* Pinned Origami Faceted Iris Wipe Stage -> Reveals About & Map */}
      <div
        ref={wipeContainerRef}
        data-theme={irisTheme}
        className="relative min-h-screen overflow-hidden bg-[#F6F5F1] text-[#1B1B1D]"
      >
        {/* Subtle Architectural Background Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(27,27,29,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,27,29,0.05) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Revealed About & Dotted Matrix Map Layer */}
        <div
          id="about"
          className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-[92px] pb-16 sm:px-8 lg:px-10"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#1B1B1D]/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
                01 // PROFILE &amp; ORIGIN
              </p>
              <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-6xl lg:text-7xl">
                A little about me<span className="text-[#FD9800]">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#55534F]">
              Software engineering student &amp; founding infrastructure engineer operating out of
              Pakistan.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Key Metrics with Architectural Leader Lines */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative rounded-2xl border border-[#1B1B1D]/12 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55534F]">
                      Academic Track
                    </span>
                    <div className="tabular-nums mt-1 text-4xl font-extrabold tracking-[-0.04em] text-[#1B1B1D]">
                      2027
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1B1B1D]">
                      NUCES-FAST · BS Software Engineering
                    </p>
                  </div>
                  <span
                    className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#55534F]"
                    aria-hidden="true"
                  >
                    <span className="h-px w-10 bg-[#1B1B1D]/25" />
                    <span className="h-2 w-2 rounded-full bg-[#FD9800]" />
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl border border-[#1B1B1D]/12 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55534F]">
                      Cloud Credentials
                    </span>
                    <div className="tabular-nums mt-1 text-4xl font-extrabold tracking-[-0.04em] text-[#1B1B1D]">
                      3<span className="text-[#FD9800]">x</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1B1B1D]">
                      AWS Certified (Cloud, AI &amp; Serverless)
                    </p>
                  </div>
                  <span
                    className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#55534F]"
                    aria-hidden="true"
                  >
                    <span className="h-px w-10 bg-[#1B1B1D]/25" />
                    <span className="h-2 w-2 rounded-full bg-[#FD9800]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Right Dotted Matrix Map with Pulsing Pin & Floating Location Card */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-[#1B1B1D]/15 bg-[#EFECE5] p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#55534F]">
                  <span>GEO // MATRIX TELEMETRY</span>
                  <span className="tabular-nums text-[#1B1B1D]">33.6844° N, 73.0479° E</span>
                </div>

                {/* Dotted Matrix Map SVG */}
                <div className="relative w-full">
                  <svg
                    viewBox="0 0 360 160"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Dotted matrix world map highlighting Pakistan"
                  >
                    {MAP_ROWS.map((row, r) =>
                      row.split('').map((cell, c) => {
                        if (cell !== 'X') return null;
                        const isNearPin =
                          Math.abs(c - PIN_COL) <= 1 && Math.abs(r - PIN_ROW) <= 1;
                        return (
                          <circle
                            key={`${r}-${c}`}
                            cx={c * 10 + 5}
                            cy={r * 10 + 5}
                            r={isNearPin ? 2.6 : 1.9}
                            fill={isNearPin ? '#1B1B1D' : 'rgba(27, 27, 29, 0.25)'}
                          />
                        );
                      })
                    )}

                    {/* Architectural Leader Line to Pin */}
                    <polyline
                      points={`18,125 140,125 ${PIN_COL * 10 + 5},${PIN_ROW * 10 + 5}`}
                      fill="none"
                      stroke="#FD9800"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />

                    {/* Pulsing #FD9800 Location Pin */}
                    <circle
                      cx={PIN_COL * 10 + 5}
                      cy={PIN_ROW * 10 + 5}
                      r="11"
                      fill="rgba(253, 152, 0, 0.22)"
                    >
                      <animate
                        attributeName="r"
                        values="6;15;6"
                        dur="2.4s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.8;0.1;0.8"
                        dur="2.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle
                      cx={PIN_COL * 10 + 5}
                      cy={PIN_ROW * 10 + 5}
                      r="4.5"
                      fill="#FD9800"
                      stroke="#1B1B1D"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Floating Location Card */}
                  <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-[#1B1B1D]/15 bg-white px-4 py-3 shadow-md sm:mt-0 sm:absolute sm:bottom-3 sm:left-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FD9800]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-[0.06em] text-[#1B1B1D]">
                        Islamabad / Lahore · Pakistan
                      </div>
                      <div className="tabular-nums font-mono text-[10px] text-[#55534F]">
                        PKT (UTC+5) · Remote Worldwide
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Origami Faceted Iris Wipe Overlay (Hidden automatically in reduced-motion) */}
        <div
          ref={blackBackdropRef}
          className="pointer-events-none absolute inset-0 z-20 bg-black motion-reduce:hidden"
          aria-hidden="true"
        />
        <svg
          viewBox="-100 -100 200 200"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full motion-reduce:hidden"
          aria-hidden="true"
        >
          <g ref={polyGroupRef}>
            {facets.map((f) => (
              <polygon
                key={f.id}
                points={f.points}
                fill={f.fill}
                stroke={f.fill}
                strokeWidth="0.45"
                className="origami-shard"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Full Verbatim About Bio & Animated Metrics */}
      <div
        ref={bioSectionRef}
        data-theme="light"
        className="border-b border-[#1B1B1D]/10 bg-[#F6F5F1] pt-6 pb-24 text-[#1B1B1D] lg:pb-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-10 border-t border-[#1B1B1D]/15 pt-12 lg:grid-cols-12">
            <div className="about-reveal lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
                ENGINEERING ETHOS
              </p>
              <h3 className="section-heading mt-2 text-2xl font-extrabold text-[#1B1B1D] sm:text-3xl">
                Full ownership from commit to production.
              </h3>
            </div>

            <div className="lg:col-span-8">
              <p className="about-reveal mb-10 text-xl font-medium leading-relaxed text-[#1B1B1D] sm:text-2xl">
                I&apos;m a Software Engineer at Sevteq. I don&apos;t just build features. I build
                the infrastructure that keeps them running. From slashing AWS costs by 40% using
                Terraform and ECS Fargate, to blocking bot attacks with WAF and JA3 fingerprinting,
                to shipping code through zero-downtime CI/CD pipelines. I own the full journey from
                commit to production. I&apos;ve worked on real estate marketplaces, banking apps, and
                AI integrations. But what I actually care about is what happens after the code is
                written — that it deploys cleanly, scales without drama, and stays secure under
                pressure. If you&apos;re building something that needs to run right, let&apos;s
                talk.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="about-reveal rounded-2xl border border-[#1B1B1D]/12 bg-white p-5 transition-colors duration-300 hover:border-[#FD9800]"
                  >
                    <div className="tabular-nums text-3xl font-extrabold tracking-[-0.04em] text-[#1B1B1D] sm:text-4xl">
                      <span data-about-count={stat.value}>{stat.value}</span>
                      <span className="text-[#FD9800]">{stat.suffix}</span>
                    </div>
                    <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#55534F]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
