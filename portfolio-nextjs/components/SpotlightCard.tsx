'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  surface?: 'dark' | 'light';
  tilt?: boolean;
  className?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

export default function SpotlightCard({
  children,
  surface = 'dark',
  tilt = true,
  className = '',
  onClick,
  role,
  tabIndex,
  ariaLabel,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--px', `${x}px`);
    el.style.setProperty('--py', `${y}px`);

    if (
      tilt &&
      e.pointerType !== 'touch' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-tilting');
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      const rx = (-ny * 7).toFixed(2);
      const ry = (nx * 7).toFixed(2);
      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      ref={cardRef}
      role={role || (onClick ? 'button' : undefined)}
      tabIndex={tabIndex ?? (onClick ? 0 : undefined)}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${
        surface === 'light' ? 'spotlight-card--light' : 'spotlight-card--dark'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="spotlight-card__content h-full">{children}</div>
    </div>
  );
}
