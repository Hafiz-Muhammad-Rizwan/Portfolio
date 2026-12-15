'use client';

import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import AuroraStage from '@/components/AuroraStage';
import RollingButton from '@/components/RollingButton';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

const footerLinks = {
  sections: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
  ],
  resources: [
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Badges', href: '#badges' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ],
};

const socialLinks = [
  {
    icon: FaGithub,
    href: 'https://github.com/Hafiz-Muhammad-Rizwan',
    label: 'GitHub',
  },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/hafiz-muhammad-rizwanrizwan-33328a374',
    label: 'LinkedIn',
  },
  {
    icon: FaTwitter,
    href: 'https://twitter.com/hafizrizwan',
    label: 'Twitter',
  },
  {
    icon: FaEnvelope,
    href: 'mailto:hafizmuhammadrizwan359@gmail.com',
    label: 'Email',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [pktParts, setPktParts] = useState<{
    hours: string;
    minutes: string;
    seconds: string;
  } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).formatToParts(new Date());

      const lookup = (type: string) =>
        parts.find((p) => p.type === type)?.value || '00';

      setPktParts({
        hours: lookup('hour'),
        minutes: lookup('minute'),
        seconds: lookup('second'),
      });
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleWordmarkPointerMove = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollTo(href, -74);
  };

  return (
    <AuroraStage id="closing-cta" className="overflow-hidden">
      <footer className="relative pt-20 pb-8 text-[#F6F5F1] lg:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Closing CTA Band */}
          <div className="mb-16 border-b border-white/15 pb-16">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#FD9800]">
              12 // CLOSING TRANSMISSION
            </p>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <h2 className="section-heading max-w-3xl text-4xl font-extrabold text-[#F6F5F1] sm:text-6xl lg:text-7xl">
                Ready to build infrastructure that{' '}
                <span className="text-[#FD9800]">ships cleanly</span> and scales
                without drama.
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <RollingButton
                  label="Start a Conversation"
                  href="#contact"
                  variant="solid"
                  arrow="↑"
                />
                <RollingButton
                  label="Email Directly"
                  href="mailto:hafizmuhammadrizwan359@gmail.com"
                  variant="outline"
                  arrow="↗"
                />
              </div>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            {/* Brand & Live PKT Clock */}
            <div className="md:col-span-6 space-y-5">
              <p className="max-w-md text-sm leading-relaxed text-[#F6F5F1]/75">
                Building secure, cost-optimized cloud infrastructure with AWS,
                Terraform, and GitLab CI/CD. Let&apos;s create something
                amazing together.
              </p>

              {/* Live PKT Timezone Clock with Blinking Colon */}
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#F6F5F1]">
                <span
                  className="h-2 w-2 rounded-full bg-[#FD9800]"
                  aria-hidden="true"
                />
                <span className="text-[#F6F5F1]/65">PKT · UTC+5</span>
                <span className="tabular-nums font-semibold text-[#F6F5F1]">
                  {pktParts ? (
                    <>
                      {pktParts.hours}
                      <span className="clock-colon text-[#FD9800]">:</span>
                      {pktParts.minutes}
                      <span className="clock-colon text-[#FD9800]">:</span>
                      {pktParts.seconds}
                    </>
                  ) : (
                    '--:--:--'
                  )}
                </span>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel={
                      href.startsWith('mailto')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    aria-label={label}
                    className="link-sweep inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F6F5F1]/75 hover:text-[#FD9800]"
                  >
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FD9800]">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.sections.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="link-sweep text-sm text-[#F6F5F1]/75 hover:text-[#F6F5F1]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="md:col-span-3">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FD9800]">
                Explore
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="link-sweep text-sm text-[#F6F5F1]/75 hover:text-[#F6F5F1]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright Row */}
          <div className="flex flex-col items-start justify-between gap-3 py-6 font-mono text-xs text-[#F6F5F1]/60 sm:flex-row sm:items-center">
            <p>© {currentYear} Hafiz Muhammad Rizwan. All rights reserved.</p>
            <p>hafizmuhammadrizwan.tech · Next.js · GSAP · Lenis</p>
          </div>
        </div>

        {/* Interactive Oversized Wordmark Spotlight */}
        <div
          onPointerMove={handleWordmarkPointerMove}
          className="mt-4 w-full overflow-hidden px-3 sm:px-6"
        >
          <div
            ref={wordmarkRef}
            className="footer-wordmark text-center"
            aria-label="Hafiz Muhammad Rizwan"
          >
            RIZWAN.
          </div>
        </div>
      </footer>
    </AuroraStage>
  );
}
