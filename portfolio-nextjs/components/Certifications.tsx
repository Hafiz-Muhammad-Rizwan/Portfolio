'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiCoursera, SiUdemy } from 'react-icons/si';
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaAws,
  FaTimes,
  FaCalendarAlt,
} from 'react-icons/fa';
import SpotlightCard from '@/components/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

interface Certification {
  id: string;
  name: string;
  issuer: string;
  platform: 'coursera' | 'udemy' | 'aws' | 'other';
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl: string;
}

const platformIconMap = {
  coursera: SiCoursera,
  udemy: SiUdemy,
  aws: FaAws,
  other: FaCertificate,
};

const certifications: Certification[] = [
  {
    id: '8',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    platform: 'aws',
    issueDate: '2025',
    imageUrl:
      '/images/AWS Certified Cloud Practitioner certificate_Hafiz-Muhammad-Rizwan.jpg',
  },
  {
    id: '7',
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    platform: 'aws',
    issueDate: '2025',
    imageUrl: '/images/AWS Certified AI Practitioner.jpeg',
  },
  {
    id: '1',
    name: 'Flutter and Dart: Developing iOS, Android, and Mobile Apps',
    issuer: 'Coursera',
    platform: 'coursera',
    issueDate: 'Jan 2026',
    credentialId: 'G335TBGX2GKW',
    credentialUrl: 'https://coursera.org/verify/G335TBGX2GKW',
    imageUrl: '/images/Flutter IBM- Hafiz Muhammad Rizwan.jpeg',
  },
  {
    id: '2',
    name: 'Python for Data Science, AI & Development',
    issuer: 'Coursera',
    platform: 'coursera',
    issueDate: 'Oct 2025',
    credentialId: 'L920C94VN3ZV',
    credentialUrl: 'https://coursera.org/verify/L920C94VN3ZV',
    imageUrl: '/images/AI For Everyone -Hafiz Muhammad Rizwan.jpeg',
  },
  {
    id: '3',
    name: 'AWS Hands on Introduction',
    issuer: 'Udemy',
    platform: 'udemy',
    issueDate: 'May 2026',
    imageUrl: '/images/AWS Hands On-Hafiz Muhammad Rizwan.jpg',
  },
  {
    id: '4',
    name: 'Java Spring Boot',
    issuer: 'Coursera',
    platform: 'coursera',
    issueDate: 'Dec 2025',
    credentialId: 'NS3IOWV0QZIB',
    credentialUrl: 'https://coursera.org/verify/NS3IOWV0QZIB',
    imageUrl: '/images/Spring Boot - Hafiz Muhammad Rizwan.jpeg',
  },
  {
    id: '5',
    name: 'AI For Everyone',
    issuer: 'Coursera',
    platform: 'coursera',
    issueDate: 'Aug 2025',
    credentialId: 'CTIOH9F2A7D5',
    credentialUrl: 'https://coursera.org/verify/CTIOH9F2A7D5',
    imageUrl: '/images/AI For Everyone -Hafiz Muhammad Rizwan.jpeg',
  },
  {
    id: '6',
    name: 'Java Script',
    issuer: 'Coursera',
    platform: 'coursera',
    issueDate: 'Jul 2025',
    credentialId: 'O6ADC3W0RHEF',
    credentialUrl: 'https://coursera.org/verify/O6ADC3W0RHEF',
    imageUrl: '/images/java Script- Hafiz Muhammad Rizwan.jpeg',
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cert-reveal', {
          y: 24,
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

  useEffect(() => {
    if (!selectedCert) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCert]);

  return (
    <section
      ref={sectionRef}
      id="certifications"
      data-theme="light"
      className="border-b border-[#1B1B1D]/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="cert-reveal mb-14 flex flex-col justify-between gap-4 border-b border-[#1B1B1D]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
              08 // VERIFIED CREDENTIALS
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-5xl lg:text-6xl">
              Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#55534F]">
            AWS Cloud &amp; AI certifications alongside specialized backend, mobile, and data
            engineering credentials.
          </p>
        </div>

        {/* Grid with White Spotlight + 3D Tilt Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const PlatformIcon = platformIconMap[cert.platform] || FaCertificate;

            return (
              <div key={cert.id} className="cert-reveal">
                <SpotlightCard
                  surface="light"
                  onClick={() => setSelectedCert(cert)}
                  ariaLabel={`Inspect ${cert.name} certificate`}
                  className="h-full"
                >
                  <div className="flex h-full flex-col">
                    <div className="relative h-44 w-full overflow-hidden border-b border-[#1B1B1D]/10 bg-[#E9E6DF]">
                      <Image
                        src={cert.imageUrl}
                        alt={`${cert.name} certificate — ${cert.issuer}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-editorial hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1B1B1D]/12 bg-[#F6F5F1] text-base text-[#1B1B1D]">
                          <PlatformIcon aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-[-0.02em] text-[#1B1B1D]">
                            {cert.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-[#55534F]">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>

                      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#55534F]">
                        <span className="tabular-nums inline-flex items-center gap-1.5">
                          <FaCalendarAlt className="text-[10px]" aria-hidden="true" />
                          {cert.issueDate}
                        </span>
                        {cert.credentialId && (
                          <span className="truncate">ID: {cert.credentialId}</span>
                        )}
                      </div>

                      <div className="mt-auto pt-2">
                        {cert.credentialUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B1B1D] bg-[#1B1B1D] px-4 py-2 text-xs font-semibold text-[#F6F5F1] transition-colors duration-200 hover:border-[#FD9800] hover:bg-[#FD9800] hover:text-[#1B1B1D]"
                          >
                            <span>View Certificate</span>
                            <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                          </a>
                        ) : (
                          <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B1B1D]/15 bg-[#F6F5F1] px-4 py-2 font-mono text-[11px] font-medium text-[#1B1B1D]">
                            <FaCertificate className="text-[10px] text-[#FD9800]" aria-hidden="true" />
                            <span>Official Certificate · Click to Preview</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#171719] text-[#F6F5F1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#FD9800]">
                {selectedCert.issuer}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#F6F5F1] transition-colors hover:border-[#FD9800] hover:bg-[#FD9800] hover:text-[#1B1B1D]"
                aria-label="Close certificate preview"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            <div className="relative h-60 w-full bg-black/40 sm:h-72">
              <Image
                src={selectedCert.imageUrl}
                alt={`${selectedCert.name} certificate — ${selectedCert.issuer}`}
                fill
                className="object-contain p-3"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#F6F5F1]">
                {selectedCert.name}
              </h3>
              <div className="mt-2 flex flex-wrap gap-4 font-mono text-xs text-[#A9A69E]">
                <span className="tabular-nums inline-flex items-center gap-1.5">
                  <FaCalendarAlt className="text-[10px] text-[#FD9800]" aria-hidden="true" />
                  {selectedCert.issueDate}
                </span>
                {selectedCert.credentialId && (
                  <span>ID: {selectedCert.credentialId}</span>
                )}
              </div>
              {selectedCert.credentialUrl && (
                <div className="mt-5">
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FD9800] px-5 py-2.5 text-xs font-bold text-[#1B1B1D] transition-opacity hover:opacity-90"
                  >
                    <span>Verify Credential</span>
                    <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
