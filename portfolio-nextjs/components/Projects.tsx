'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollingButton from '@/components/RollingButton';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    index: '01',
    title: 'Smart Product Analyzer',
    category: 'Machine Learning · NLP',
    description:
      'Combats Analysis Paralysis by using a fine-tuned RoBERTa transformer model to instantly classify Amazon product reviews as positive or negative.',
    image: '/images/sentimental-analysis-Hafiz Muhammad Rizwan.png',
    imageAlt:
      'Smart Product Analyzer — RoBERTa NLP sentiment analysis project by Hafiz Muhammad Rizwan',
    technologies: ['Python', 'NLP', 'NLTK', 'RoBERTa'],
    github: 'https://github.com/Hafiz-Muhammad-Rizwan',
    live: null as string | null,
  },
  {
    index: '02',
    title: 'Banking App System',
    category: 'FinTech · Concurrency',
    description:
      'A secure financial platform ensuring data integrity during concurrent transactions using strict row-level locking and a robust Spring Boot backend.',
    image: '/images/banking-app-Hafiz Muhammad Rizwan.jpg',
    imageAlt:
      'Banking App System — Spring Boot and Flutter banking application by Hafiz Muhammad Rizwan',
    technologies: ['Flutter', 'Spring Boot', 'Provider', 'MySQL'],
    github: 'https://github.com/Hafiz-Muhammad-Rizwan',
    live: null as string | null,
  },
  {
    index: '03',
    title: 'Professional Networking Platform',
    category: 'AWS Cloud · DevOps',
    description:
      'Deploys a full-stack platform on a secure AWS VPC with public/private subnets. Automates multi-tier deployment using a robust GitLab CI/CD pipeline.',
    image: '/images/cloud-hafiz-muhammad-rizwan.jpeg',
    imageAlt:
      'AWS VPC professional networking platform with GitLab CI/CD pipeline by Hafiz Muhammad Rizwan',
    technologies: ['DevOps', 'AWS', 'GitLab', 'CI/CD'],
    github: 'https://github.com/Hafiz-Muhammad-Rizwan',
    live: null as string | null,
  },
  {
    index: '04',
    title: 'Voter List Management System',
    category: 'Civic Tech · Real-Time',
    description:
      'SmartVote replaces slow paper voter lists with an app that lets polling officers verify citizens instantly via CNIC. Solves double voting by updating status in real-time right at the booth.',
    image: '/images/voter-list-management-Hafiz Muhammad Rizwan.jpg',
    imageAlt: 'SmartVote voter list management system by Hafiz Muhammad Rizwan',
    technologies: ['Flutter', 'Dart', 'Provider'],
    github: 'https://github.com/Hafiz-Muhammad-Rizwan',
    live: null as string | null,
  },
  {
    index: '05',
    title: 'Roomatch Pk',
    category: 'Marketplace · Full-Stack',
    description:
      'A cross-platform accommodation marketplace connecting students with verified hosts, featuring real-time booking and a comprehensive admin dashboard.',
    image: '/images/roomatchpk-Hafiz Muhammad Rizwan.png',
    imageAlt: 'Roomatch Pk student accommodation marketplace app by Hafiz Muhammad Rizwan',
    technologies: ['Flutter', 'Dart', 'Provider', 'MongoDB', 'Next.js'],
    github: 'https://github.com/Hafiz-Muhammad-Rizwan',
    live: null as string | null,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>('.case', section);

          cards.forEach((card, index) => {
            const nextCard = cards[index + 1];
            const shade = card.querySelector<HTMLElement>('.case__shade');
            if (!nextCard) return;

            gsap.to(card, {
              scale: 0.94,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 20%',
                scrub: true,
              },
            });

            if (shade) {
              gsap.to(shade, {
                opacity: 0.52,
                ease: 'none',
                scrollTrigger: {
                  trigger: nextCard,
                  start: 'top 85%',
                  end: 'top 20%',
                  scrub: true,
                },
              });
            }
          });
        }, section);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-theme="dark"
      className="border-b border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FD9800]">
              06 // SELECTED WORK
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#F6F5F1] sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A9A69E]">
            Production systems across NLP, concurrent banking backends, AWS cloud VPC pipelines,
            civic verification, and cross-platform marketplaces.
          </p>
        </div>

        {/* Sticky Stacking Project Cards */}
        <div className="work__stack">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="case shadow-2xl"
              style={{ ['--stack-index' as string]: index }}
            >
              <div className="case__shade" aria-hidden="true" />
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Details Column */}
                <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-6 lg:p-10">
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <span className="tabular-nums font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FD9800]">
                        CASE // {project.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9A69E]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-[#F6F5F1] sm:text-3xl lg:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#A9A69E] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[11px] font-medium text-[#F6F5F1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
                    {project.github && (
                      <RollingButton
                        label="Inspect on GitHub"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        size="sm"
                        arrow="↗"
                      />
                    )}
                    {project.live && (
                      <RollingButton
                        label="Live Deployment"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="solid"
                        size="sm"
                        arrow="↗"
                      />
                    )}
                  </div>
                </div>

                {/* Image Column */}
                <div className="relative min-h-[220px] border-t border-white/10 bg-[#171719] sm:min-h-[260px] md:col-span-6 md:min-h-[340px] md:border-l md:border-t-0 lg:min-h-[400px]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171719]/60 via-transparent to-transparent" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-14 flex justify-center">
          <RollingButton
            label="View All on GitHub"
            href="https://github.com/Hafiz-Muhammad-Rizwan"
            target="_blank"
            rel="noopener noreferrer"
            variant="solid"
            arrow="↗"
          />
        </div>
      </div>
    </section>
  );
}
