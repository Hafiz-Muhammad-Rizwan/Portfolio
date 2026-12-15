'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const educationList = [
  {
    degree: 'BS (Software Engineering)',
    institution: 'NUCES FAST',
    location: 'Pakistan',
    startDate: '2023',
    endDate: '2027',
    description:
      "Pursuing a Bachelor's in Software Engineering with a focus on scalable full-stack development and AI integration.",
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.edu-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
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

  return (
    <section
      ref={sectionRef}
      id="education"
      data-theme="purple"
      className="border-b border-white/15 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="edu-reveal mb-12 flex flex-col justify-between gap-4 border-b border-white/20 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FD9800]">
              07 // ACADEMIC FOUNDATION
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#F6F5F1] sm:text-5xl lg:text-6xl">
              Education
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F6F5F1]/80">
            Systems fundamentals, algorithms, and software architecture at FAST-NUCES.
          </p>
        </div>

        <div className="grid gap-6">
          {educationList.map((edu) => (
            <article
              key={edu.degree}
              className="edu-reveal rounded-2xl border border-white/20 bg-black/25 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#FD9800] sm:p-10"
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FD9800]/50 bg-[#FD9800]/15 text-2xl text-[#FD9800]">
                    <FaGraduationCap aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FD9800]">
                      {edu.institution}
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#F6F5F1] sm:text-3xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F6F5F1]/85">
                      {edu.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 md:flex-col md:items-end">
                  <span className="tabular-nums inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#F6F5F1]">
                    <FaCalendarAlt className="text-[11px] text-[#FD9800]" aria-hidden="true" />
                    {edu.startDate} – {edu.endDate}
                  </span>
                  {edu.location && (
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F6F5F1]/75">
                      <FaMapMarkerAlt className="text-[11px] text-[#FD9800]" aria-hidden="true" />
                      {edu.location}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
