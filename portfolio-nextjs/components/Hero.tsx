'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import AuroraStage from '@/components/AuroraStage';
import RollingButton from '@/components/RollingButton';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

const socials = [
  { icon: FaGithub, href: 'https://github.com/Hafiz-Muhammad-Rizwan', label: 'GitHub' },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/hafiz-muhammad-rizwanrizwan-33328a374',
    label: 'LinkedIn',
  },
  { icon: FaTwitter, href: 'https://twitter.com/hafizrizwan', label: 'Twitter' },
  { icon: FaEnvelope, href: 'mailto:hafizmuhammadrizwan359@gmail.com', label: 'Email' },
];

const metrics = [
  { target: 2, suffix: '+', label: 'Years Experience' },
  { target: 15, suffix: '+', label: 'Projects Completed' },
  { target: 40, suffix: '%', label: 'AWS Cost Reduction' },
];

const architectureNodes = [
  { code: '01', name: 'AWS WAF + JA3 Edge', detail: 'Rotating bot mitigation' },
  { code: '02', name: 'ECS Fargate Private', detail: 'Zero-downtime rolling CI/CD' },
  { code: '03', name: 'Chained PrivateLink', detail: 'NAT Gateway replacement · -40%' },
  { code: '04', name: 'Terraform IaC', detail: 'Deterministic cloud state' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { preloaderDone } = useSmoothScroll();
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !preloaderDone || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const lines = el.querySelectorAll('.hero__line-inner');
        const fades = el.querySelectorAll('.hero-fade');
        const counters = el.querySelectorAll<HTMLElement>('[data-counter]');

        gsap.fromTo(
          lines,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power4.out',
            clearProps: 'transform',
          }
        );

        gsap.fromTo(
          fades,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            delay: 0.18,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );

        counters.forEach((node) => {
          const endVal = Number(node.dataset.counter || '0');
          const state = { val: 0 };
          gsap.to(state, {
            val: endVal,
            duration: 1.25,
            delay: 0.25,
            ease: 'power3.out',
            onUpdate: () => {
              node.textContent = String(Math.round(state.val));
            },
          });
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [preloaderDone]);

  return (
    <AuroraStage
      id="home"
      className="border-b border-white/15 pt-[118px] pb-20 lg:pt-[142px] lg:pb-28"
    >
      <div
        ref={heroRef}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-10"
      >
        {/* Left Column */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {/* Status Header Bar */}
          <div className="hero-fade flex flex-wrap items-center gap-3 border-b border-white/15 pb-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F6F5F1]/75">
            <span className="text-[#FD9800]">[FOLIO-2026.HR]</span>
            <span>Cloud Systems &amp; Digital Infrastructure</span>
            <span className="ml-auto flex items-center gap-1.5 text-[#FD9800]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FD9800]" aria-hidden="true" />
              SYSTEM OPERATIONAL
            </span>
          </div>

          {/* Title & Role */}
          <div>
            <p className="hero-fade mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#FD9800]">
              Hafiz Muhammad Rizwan · Founding DevOps &amp; Full-Stack Engineer
            </p>
            <h1 className="hero-title text-5xl font-extrabold text-[#F6F5F1] sm:text-7xl lg:text-[5.5rem]">
              <span className="hero__line-mask">
                <span className="hero__line-inner">Architecture for</span>
              </span>
              <span className="hero__line-mask">
                <span className="hero__line-inner">
                  <span className="text-[#FD9800]">reliable</span> digital
                </span>
              </span>
              <span className="hero__line-mask">
                <span className="hero__line-inner">
                  systems
                  <span className="stop-ping" aria-hidden="true" />
                </span>
              </span>
            </h1>
          </div>

          <p className="hero-fade max-w-2xl text-lg leading-relaxed text-[#F6F5F1]/80 sm:text-xl">
            I build secure cloud infrastructure that ships cleanly and scales without drama.
          </p>

          {/* Rolling CTAs */}
          <div className="hero-fade flex flex-wrap items-center gap-4">
            <RollingButton
              label="Inspect Case Studies"
              href="#projects"
              variant="solid"
              arrow="↓"
            />
            <RollingButton
              label="Explore Timeline"
              href="#experience"
              variant="outline"
              arrow="→"
            />
          </div>

          {/* Tabular Metrics */}
          <div className="hero-fade grid max-w-xl grid-cols-3 gap-5 border-t border-white/15 pt-7">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="tabular-nums text-3xl font-extrabold tracking-[-0.04em] text-[#F6F5F1] sm:text-4xl">
                  <span data-counter={m.target}>{m.target}</span>
                  <span className="text-[#FD9800]">{m.suffix}</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F6F5F1]/60">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="hero-fade flex flex-wrap items-center gap-5 pt-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="link-sweep inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F6F5F1]/75 transition-colors hover:text-[#FD9800]"
              >
                <Icon className="text-sm" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column — Infrastructure Topology & Spec Panel (No Portrait) */}
        <div className="hero-fade lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-[#171719]/90 p-5 backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F6F5F1]/70">
              <span>TELEMETRY // REF. HR-09</span>
              <span className="flex items-center gap-1.5 text-[#FD9800]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FD9800]" aria-hidden="true" />
                ONLINE
              </span>
            </div>

            {/* Architectural Infrastructure Pipeline Topology */}
            <div className="rounded-xl border border-white/10 bg-black/60 p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#A9A69E]">
                <span>Production Topology</span>
                <span className="tabular-nums text-[#FD9800]">eu / us-east · HA</span>
              </div>

              <div className="space-y-2.5">
                {architectureNodes.map((node, i) => (
                  <div
                    key={node.code}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#171719]/90 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="tabular-nums font-mono text-[11px] font-bold text-[#FD9800]">
                        {node.code}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#F6F5F1]">
                          {node.name}
                        </div>
                        <div className="truncate font-mono text-[10px] text-[#A9A69E]">
                          {node.detail}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        i === 0 ? 'bg-[#FD9800]' : 'bg-[#F6F5F1]/40'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {[
                ['Current Focus', 'Founding DevOps Engineer @ Sevteq'],
                ['Discipline', 'AWS · Terraform · CI/CD'],
                ['Availability', 'Open to engineering conversations'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 last:border-0 last:pb-0"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F6F5F1]/60">
                    {label}
                  </span>
                  <span className="text-right text-sm font-medium text-[#F6F5F1]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/15 bg-black/75 p-4 font-mono text-xs leading-relaxed text-[#F6F5F1]/80 backdrop-blur">
            <span className="mr-2 text-[#FD9800]">&gt;</span>
            <span className="font-semibold text-[#F6F5F1]">Core Axiom:</span>{' '}
            complexity is borrowed reliability with exponential interest.
          </div>
        </div>
      </div>
    </AuroraStage>
  );
}
