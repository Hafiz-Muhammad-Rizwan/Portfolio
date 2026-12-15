'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    index: '01',
    title: 'Founding DevOps Engineer',
    company: 'Sevteq Solutions',
    location: 'Remote',
    startDate: 'Feb 2026',
    endDate: 'Present',
    current: true,
    description:
      'Co-founded Sevteq and own all cloud infrastructure architecture decisions, deployment pipelines, security, and cost.',
    achievements: [
      'Cut AWS costs by 40% by replacing NAT Gateways with chained PrivateLink VPC endpoints across ECS Fargate private subnets',
      'Built GitLab CI/CD pipelines for zero-downtime rolling deployments with container security baked into the build, not added after',
      'Configured AWS WAF with JA3 TLS fingerprinting to block rotating bot traffic at the edge, and wired CloudWatch Container Insights through private endpoints for full observability',
    ],
  },
  {
    index: '02',
    title: 'Teaching Assistant',
    company: 'NUCES FAST',
    location: 'Pakistan',
    startDate: 'Aug 2025',
    endDate: 'May 2026',
    current: false,
    description:
      'Supported 100+ students across Operating Systems, Database Systems, Discrete Structures, and ICT over two semesters.',
    achievements: [
      'Ran OS lab sessions in C and Bash — CPU scheduling, process synchronisation, semaphores, mutexes, and deadlock debugging in multi-threaded programs',
      'Designed SQL labs covering query optimisation in MySQL, and introduced ICT students to frontend fundamentals from scratch',
    ],
  },
  {
    index: '03',
    title: 'Flutter Developer Intern',
    company: 'IPS Technologies',
    location: 'Remote',
    startDate: 'Apr 2025',
    endDate: 'Aug 2025',
    current: false,
    description:
      'Leading the development of cross-platform mobile solutions like Roomatch Pk and Real Couple.',
    achievements: [
      'Led and mentored a team of interns through the full agile development lifecycle',
      'Delivered a comprehensive accommodation marketplace (Roomatch Pk) for student housing',
      'Built a secure, real-time dating application (Real Couple) with user verification',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.max(getDistance() + 360, 900)}`,
              pin: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressBar) {
                  progressBar.style.transform = `scaleX(${self.progress})`;
                }
                const nextIdx = Math.min(
                  experiences.length - 1,
                  Math.floor(self.progress * experiences.length + 0.15)
                );
                setActiveIdx(nextIdx);
              },
            },
          });

          stRef.current = tween.scrollTrigger || null;
        }, section);

        return () => {
          stRef.current = null;
          ctx.revert();
        };
      }
    );

    return () => mm.revert();
  }, []);

  const jumpToMilestone = (index: number) => {
    setActiveIdx(index);
    const st = stRef.current;
    if (!st) return;
    const targetRatio =
      experiences.length <= 1 ? 0 : index / (experiences.length - 1);
    const y = st.start + (st.end - st.start) * targetRatio;
    scrollTo(y, 0);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-theme="stone"
      className="relative border-b border-[#1B1B1D]/15 py-20 lg:py-0"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between px-5 sm:px-8 lg:min-h-screen lg:px-10 lg:pt-[92px] lg:pb-8">
        {/* Top Editorial Header & Progress Rail */}
        <div className="mb-6 flex flex-col gap-5 border-b border-[#1B1B1D]/15 pb-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
                05 // TIMELINE
              </p>
              <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-5xl lg:text-6xl">
                Work Experience
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1B1D]">
                {String(activeIdx + 1).padStart(2, '0')} /{' '}
                {String(experiences.length).padStart(2, '0')}
              </span>
              <div className="hidden lg:flex items-center gap-2">
                {experiences.map((exp, idx) => (
                  <button
                    key={exp.company}
                    type="button"
                    onClick={() => jumpToMilestone(idx)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      activeIdx === idx
                        ? 'border-[#1B1B1D] bg-[#1B1B1D] text-[#F6F5F1]'
                        : 'border-[#1B1B1D]/20 bg-transparent text-[#55534F] hover:border-[#1B1B1D] hover:text-[#1B1B1D]'
                    }`}
                  >
                    {exp.index} {exp.company}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Progress Rail */}
          <div
            className="hidden lg:block h-[3px] w-full overflow-hidden rounded-full bg-[#1B1B1D]/15"
            aria-hidden="true"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#FD9800]"
            />
          </div>
        </div>

        {/* Horizontal Track on Desktop / Stack on Mobile */}
        <div ref={viewportRef} className="w-full overflow-x-clip">
          <div
            ref={trackRef}
            className="flex flex-col gap-6 lg:w-max lg:flex-row lg:gap-8 lg:pr-12"
          >
            {experiences.map((exp) => (
              <article
                key={`${exp.company}-${exp.startDate}`}
                className="flex flex-col justify-between rounded-2xl border border-[#1B1B1D]/15 bg-[#F6F5F1] p-6 shadow-sm transition-colors duration-300 hover:border-[#FD9800] sm:p-8 lg:w-[min(74vw,820px)] lg:shrink-0"
              >
                <div>
                  {/* Card Meta Header */}
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#1B1B1D]/12 pb-5">
                    <div>
                      <div className="mb-2 flex items-center gap-3">
                        <span className="tabular-nums font-mono text-xs font-bold text-[#1B1B1D]">
                          [{exp.index}]
                        </span>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FD9800] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B1B1D]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#1B1B1D]"
                              aria-hidden="true"
                            />
                            Current Role
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#1B1B1D] sm:text-3xl">
                        {exp.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-medium text-[#55534F]">
                        <span className="inline-flex items-center gap-1.5 text-[#1B1B1D]">
                          <FaBriefcase className="text-xs text-[#FD9800]" aria-hidden="true" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FaMapMarkerAlt className="text-xs" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="tabular-nums inline-flex items-center gap-2 rounded-full border border-[#1B1B1D]/20 bg-[#E9E6DF] px-3.5 py-1.5 font-mono text-xs font-medium text-[#1B1B1D]">
                      <FaCalendarAlt className="text-[11px] text-[#55534F]" aria-hidden="true" />
                      <span>
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-5 text-base font-medium leading-relaxed text-[#1B1B1D]">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-3">
                    {exp.achievements.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#55534F]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD9800]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1B1B1D]/10 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#55534F]">
                  <span>{exp.company}</span>
                  <span>
                    {exp.startDate} → {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Scroll Hint on Desktop */}
        <div className="mt-6 hidden lg:flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#55534F]">
          <span>Scroll vertically to traverse career timeline</span>
          <span>Sevteq Solutions · NUCES FAST · IPS Technologies</span>
        </div>
      </div>
    </section>
  );
}
