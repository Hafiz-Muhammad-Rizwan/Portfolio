'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';
import RollingButton from '@/components/RollingButton';

type HeaderTheme = 'black' | 'dark' | 'light' | 'stone' | 'purple' | 'orange';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'AI & Cloud', href: '#ai-cloud' },
  { name: 'Showcase', href: '#showcase-dial' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTheme, setActiveTheme] = useState<HeaderTheme>('black');
  const { lenis, scrollTo } = useSmoothScroll();

  const updateHeaderState = useCallback(() => {
    const scrollY = window.scrollY || window.pageYOffset;
    setScrolled(scrollY > 36);

    const probeY = scrollY > 36 ? 76 : 90;
    const themedSections = document.querySelectorAll<HTMLElement>('[data-theme]');
    for (let i = 0; i < themedSections.length; i++) {
      const el = themedSections[i];
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const theme = el.dataset.theme as HeaderTheme | undefined;
        if (theme) {
          setActiveTheme(theme);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState);

    if (lenis) {
      lenis.on('scroll', updateHeaderState);
    }

    const observer = new MutationObserver(updateHeaderState);
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
      observer.disconnect();
      if (lenis) {
        lenis.off('scroll', updateHeaderState);
      }
    };
  }, [lenis, updateHeaderState]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsOpen(false);
    scrollTo(href, -74);
  };

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      data-header-theme={activeTheme}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <Link
          href="/"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              scrollTo(0, 0);
            }
          }}
          className="group flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-[-0.04em]"
          style={{ color: 'var(--hdr-fg)' }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-transform duration-300 group-hover:rotate-12"
            style={{
              borderColor: 'var(--hdr-border)',
              color: 'var(--hdr-fg)',
            }}
          >
            HR
          </span>
          <span className="flex items-baseline">
            <span>HAFIZ</span>
            <span
              className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor:
                  activeTheme === 'orange' ? '#1B1B1D' : '#FD9800',
              }}
              aria-hidden="true"
            />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="nav-roll text-[13px] font-medium tracking-[-0.01em]"
              style={{ color: 'var(--hdr-muted)' }}
            >
              <span className="nav-roll__inner" data-label={item.name}>
                {item.name}
              </span>
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">
            <RollingButton
              label="Let's Talk"
              href="#contact"
              variant={activeTheme === 'orange' ? 'dark' : 'outline'}
              size="sm"
              arrow="↗"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
            style={{
              borderColor: 'var(--hdr-border)',
              color: 'var(--hdr-fg)',
            }}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden absolute left-0 right-0 top-full border-b px-5 py-5 shadow-2xl"
          style={{
            backgroundColor: 'var(--hdr-drawer-bg, #09090B)',
            borderColor: 'var(--hdr-border)',
            color: 'var(--hdr-fg)',
          }}
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                style={{ color: 'var(--hdr-fg)' }}
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t sm:hidden" style={{ borderColor: 'var(--hdr-border)' }}>
            <RollingButton
              label="Let's Talk"
              href="#contact"
              variant={activeTheme === 'orange' ? 'dark' : 'outline'}
              size="sm"
              arrow="↗"
              onClick={() => setIsOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
}
