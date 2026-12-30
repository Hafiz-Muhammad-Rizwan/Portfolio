'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaAws, FaTimes, FaRobot, FaCloud } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import SpotlightCard from '@/components/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface Badge {
  id: string;
  name: string;
  category: string;
  issuer: string;
  imageUrl: string;
  icon: IconType;
  description: string;
}

const badges: Badge[] = [
  {
    id: '1',
    name: 'AWS AI Practitioner',
    category: 'Artificial Intelligence',
    issuer: 'Amazon Web Services',
    imageUrl: '/images/Hafiz-Muhammad-Rizwan-AI Practioner Badge.jpeg',
    icon: FaRobot,
    description:
      'AWS AI/ML services, generative AI concepts, and responsible AI practices.',
  },
  {
    id: '2',
    name: 'AWS Certified Cloud Practitioner',
    category: 'Cloud Certification',
    issuer: 'Amazon Web Services',
    imageUrl:
      '/images/AWS Certified Cloud Practitioner Badge_Hafiz-Muhammad-Rizwan.png',
    icon: FaAws,
    description:
      'Validates foundational, high-level understanding of AWS Cloud, services, and terminology.',
  },
  {
    id: '3',
    name: 'AWS Serverless Demonstrated',
    category: 'Serverless Architecture',
    issuer: 'Amazon Web Services',
    imageUrl:
      '/images/aws-serverless-demonstrated-Hafiz Muhammad Rizwan.png',
    icon: FaCloud,
    description:
      'Demonstrates practical understanding of building and operating serverless solutions on AWS.',
  },
  {
  id: '4',
  name: 'AWS Application Networking Demonstrated',
  category: 'Application Networking',
  issuer: 'Amazon Web Services',
  imageUrl:
    '/images/hafiz-muhammad-rizwan-aws-application-networking-demonstrated.png',
  icon: FaCloud,
  description:
    'Demonstrates practical understanding of configuring and managing application networking solutions on AWS.',
  },
  {
    id: '5',
    name: 'AWS Trained Solutions Architect',
    category: 'Cloud Training',
    issuer: 'Amazon Web Services',
    imageUrl:
      '/images/Hafiz-muhammad-rizwan-aws-simulearn-solutions-architect-training-badge.png',
  icon: FaAws,
  description:
    'Demonstrates hands-on practical experience with AWS cloud services, architecture, and designing cloud solutions.',
  },
];

export default function Badges() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.badge-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!selectedBadge) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBadge(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedBadge]);

  return (
    <section
      ref={sectionRef}
      id="badges"
      data-theme="dark"
      className="border-b border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="badge-reveal mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FD9800]">
              <FaAws className="text-sm" aria-hidden="true" />
              09 // AWS CREDENTIALS
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#F6F5F1] sm:text-5xl lg:text-6xl">
              AWS Credentials
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A9A69E]">
            Certifications and completed AWS learning programs.
          </p>
        </div>

        {/* Interactive Spotlight + 3D Tilt Badge Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div key={badge.id} className="badge-reveal">
                <SpotlightCard
                  surface="dark"
                  onClick={() => setSelectedBadge(badge)}
                  ariaLabel={`View ${badge.name} badge`}
                  className="h-full p-7"
                >
                  <div className="flex h-full flex-col items-start">
                    <div className="mb-6 flex w-full items-center justify-between gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#FD9800]/50 bg-black/50 p-1">
                        <Image
                          src={badge.imageUrl}
                          alt={`${badge.name} digital badge`}
                          fill
                          sizes="80px"
                          className="rounded-full object-contain p-1"
                        />
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FD9800]/35 bg-[#FD9800]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FD9800]">
                        <Icon className="text-[11px]" aria-hidden="true" />
                        {badge.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-[-0.025em] text-[#F6F5F1]">
                      {badge.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#A9A69E]">
                      {badge.issuer}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[#A9A69E]">
                      {badge.description}
                    </p>

                    <div className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FD9800]">
                      <span>Inspect Badge</span>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedBadge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBadge.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#171719] p-7 text-center text-[#F6F5F1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#F6F5F1] transition-colors hover:border-[#FD9800] hover:bg-[#FD9800] hover:text-[#1B1B1D]"
              aria-label="Close badge detail"
            >
              <FaTimes className="text-xs" />
            </button>

            <div className="mx-auto mb-5 relative h-40 w-40 rounded-full border-2 border-[#FD9800]/60 bg-black/40 p-2">
              <Image
                src={selectedBadge.imageUrl}
                alt={`${selectedBadge.name} badge enlarged view`}
                fill
                className="rounded-full object-contain p-3"
                sizes="160px"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FD9800]/40 bg-[#FD9800]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FD9800]">
              {selectedBadge.category}
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-[#F6F5F1]">
              {selectedBadge.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#A9A69E]">
              {selectedBadge.issuer}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F5F1]/80">
              {selectedBadge.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
