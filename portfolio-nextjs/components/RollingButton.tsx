'use client';

import React from 'react';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';

interface RollingButtonProps {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'solid' | 'outline' | 'dark';
  size?: 'md' | 'sm';
  arrow?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function RollingButton({
  label,
  href,
  onClick,
  variant = 'solid',
  size = 'md',
  arrow = '↗',
  target,
  rel,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: RollingButtonProps) {
  const { scrollTo } = useSmoothScroll();

  const variantClass =
    variant === 'solid'
      ? 'btn-roll--solid'
      : variant === 'dark'
        ? 'btn-roll--dark'
        : 'btn-roll--outline';

  const sizeClass = size === 'sm' ? 'btn-roll--sm' : '';

  const content = (
    <>
      <span className="btn-roll__label-wrap">
        <span className="btn-roll__clip">
          <span className="btn-roll__text" data-label={label}>
            {label}
          </span>
        </span>
      </span>
      <span className="btn-roll__arrow" aria-hidden="true">
        <span className="btn-roll__arrow-glyph">{arrow}</span>
      </span>
    </>
  );

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (href && href.startsWith('#')) {
      e.preventDefault();
      scrollTo(href, -74);
    }
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel || label}
        onClick={handleAnchorClick}
        className={`btn-roll ${variantClass} ${sizeClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel || label}
      onClick={onClick}
      className={`btn-roll ${variantClass} ${sizeClass} disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {content}
    </button>
  );
}
