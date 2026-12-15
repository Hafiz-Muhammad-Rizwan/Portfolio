'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaJava,
  FaGithub,
} from 'react-icons/fa';
import {
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiSpring,
  SiTerraform,
  SiPostgresql,
  SiGitlab,
} from 'react-icons/si';
import SpotlightCard from '@/components/SpotlightCard';
import MarqueeTapes from '@/components/MarqueeTapes';

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    index: '01',
    domain: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: FaAws, role: 'ECS Fargate · VPC · WAF · IAM' },
      { name: 'Docker', icon: FaDocker, role: 'Multi-stage hardened images' },
      { name: 'Terraform', icon: SiTerraform, role: 'Modular Infrastructure as Code' },
      { name: 'Github Actions', icon: FaGithub, role: 'Automated CI/CD workflows' },
      { name: 'GitLab CI', icon: SiGitlab, role: 'Zero-downtime rolling pipelines' },
      { name: 'Git', icon: FaGitAlt, role: 'Version control & release flow' },
    ],
  },
  {
    index: '02',
    domain: 'Backend & Mobile',
    skills: [
      { name: 'Java', icon: FaJava, role: 'Concurrent enterprise backends' },
      { name: 'Spring Boot', icon: SiSpring, role: 'Transactional REST APIs' },
      { name: 'Node.js', icon: FaNodeJs, role: 'Async API & service runtime' },
      { name: 'Flutter', icon: SiFlutter, role: 'Cross-platform mobile apps' },
      { name: 'Dart', icon: SiDart, role: 'Typed reactive client code' },
      { name: 'React', icon: FaReact, role: 'Component UI & Next.js' },
    ],
  },
  {
    index: '03',
    domain: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, role: 'Document store & aggregations' },
      { name: 'PostgreSQL', icon: SiPostgresql, role: 'ACID relational modeling' },
      { name: 'Firebase', icon: SiFirebase, role: 'Real-time sync & auth' },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.skill-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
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
      id="skills"
      data-theme="dark"
      className="border-b border-white/10 pt-24 pb-10 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="skill-reveal mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FD9800]">
              02 // CORE STACK
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#F6F5F1] sm:text-5xl lg:text-6xl">
              Skills &amp; Expertise
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A9A69E]">
            Technologies I use to build, ship, and scale.
          </p>
        </div>

        {/* Domain Groups with Spotlight & 3D Tilt Cards */}
        <div className="space-y-12">
          {skillGroups.map((group) => (
            <div key={group.domain} className="space-y-5">
              <div className="skill-reveal flex items-center gap-3">
                <span className="tabular-nums font-mono text-xs font-semibold text-[#FD9800]">
                  {group.index}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#F6F5F1]">
                  {group.domain}
                </h3>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="skill-reveal">
                      <SpotlightCard surface="dark" className="h-full p-5">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-xl text-[#FD9800]">
                            <Icon aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-base font-bold tracking-[-0.02em] text-[#F6F5F1]">
                              {skill.name}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#A9A69E]">
                              {skill.role}
                            </p>
                          </div>
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Crossed Counter-Scrolling Diagonal Marquee Tapes */}
      <div className="mt-14">
        <MarqueeTapes />
      </div>
    </section>
  );
}
