'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollingButton from '@/components/RollingButton';

gsap.registerPlugin(ScrollTrigger);

type ShapeKind = 0 | 1 | 2;

const shapes: { id: ShapeKind; code: string; label: string; caption: string }[] = [
  {
    id: 0,
    code: '01',
    label: 'AI Lightbulb',
    caption: 'RoBERTa NLP, sentiment classifiers & agentic reasoning pipelines',
  },
  {
    id: 1,
    code: '02',
    label: 'Cloud Node',
    caption: 'Terraform IaC, ECS Fargate & PrivateLink VPC architectures',
  },
  {
    id: 2,
    code: '03',
    label: 'Code Brackets',
    caption: 'Spring Boot, Next.js & Flutter full-stack product delivery',
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  radius: number;
  color: string;
  seed: number;
}

interface AmbientSpeck {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

function drawVectorShape(
  ctx: CanvasRenderingContext2D,
  kind: ShapeKind,
  w: number,
  h: number
) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#000000';
  ctx.strokeStyle = '#000000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = w / 2;
  const cy = h / 2;
  const unit = Math.min(w, h);

  if (kind === 0) {
    // AI Lightbulb Silhouette
    const r = unit * 0.23;
    ctx.beginPath();
    ctx.arc(cx, cy - unit * 0.06, r, Math.PI * 0.78, Math.PI * 2.22);
    ctx.lineTo(cx + r * 0.45, cy + unit * 0.19);
    ctx.lineTo(cx - r * 0.45, cy + unit * 0.19);
    ctx.closePath();
    ctx.lineWidth = unit * 0.045;
    ctx.stroke();
    ctx.fill();

    // Screw base bars
    ctx.fillRect(cx - r * 0.44, cy + unit * 0.22, r * 0.88, unit * 0.032);
    ctx.fillRect(cx - r * 0.36, cy + unit * 0.27, r * 0.72, unit * 0.032);
    ctx.fillRect(cx - r * 0.24, cy + unit * 0.32, r * 0.48, unit * 0.028);

    // Neural rays around dome
    const rayAngles = [-2.55, -2.05, -1.57, -1.09, -0.59];
    ctx.lineWidth = unit * 0.026;
    rayAngles.forEach((ang) => {
      const r1 = r * 1.32;
      const r2 = r * 1.65;
      ctx.beginPath();
      ctx.moveTo(
        cx + Math.cos(ang) * r1,
        cy - unit * 0.06 + Math.sin(ang) * r1
      );
      ctx.lineTo(
        cx + Math.cos(ang) * r2,
        cy - unit * 0.06 + Math.sin(ang) * r2
      );
      ctx.stroke();
    });
  } else if (kind === 1) {
    // Cloud Infrastructure Node Silhouette
    ctx.beginPath();
    ctx.arc(cx - unit * 0.16, cy + unit * 0.03, unit * 0.15, 0, Math.PI * 2);
    ctx.arc(cx - unit * 0.02, cy - unit * 0.09, unit * 0.19, 0, Math.PI * 2);
    ctx.arc(cx + unit * 0.17, cy + unit * 0.02, unit * 0.15, 0, Math.PI * 2);
    ctx.rect(
      cx - unit * 0.17,
      cy + unit * 0.01,
      unit * 0.35,
      unit * 0.17
    );
    ctx.fill();

    // Infrastructure cluster bars below cloud
    ctx.lineWidth = unit * 0.032;
    ctx.beginPath();
    ctx.moveTo(cx, cy + unit * 0.18);
    ctx.lineTo(cx, cy + unit * 0.3);
    ctx.moveTo(cx - unit * 0.22, cy + unit * 0.3);
    ctx.lineTo(cx + unit * 0.22, cy + unit * 0.3);
    ctx.stroke();

    [-0.22, 0, 0.22].forEach((offset) => {
      ctx.beginPath();
      ctx.arc(cx + unit * offset, cy + unit * 0.31, unit * 0.042, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Code Brackets < / >
    ctx.lineWidth = unit * 0.058;
    // Left <
    ctx.beginPath();
    ctx.moveTo(cx - unit * 0.18, cy - unit * 0.16);
    ctx.lineTo(cx - unit * 0.34, cy);
    ctx.lineTo(cx - unit * 0.18, cy + unit * 0.16);
    ctx.stroke();

    // Right >
    ctx.beginPath();
    ctx.moveTo(cx + unit * 0.18, cy - unit * 0.16);
    ctx.lineTo(cx + unit * 0.34, cy);
    ctx.lineTo(cx + unit * 0.18, cy + unit * 0.16);
    ctx.stroke();

    // Center Slash /
    ctx.beginPath();
    ctx.moveTo(cx + unit * 0.075, cy - unit * 0.24);
    ctx.lineTo(cx - unit * 0.075, cy + unit * 0.24);
    ctx.stroke();
  }
}

function sampleShapeNormalized(kind: ShapeKind, count: number) {
  const sampleW = 360;
  const sampleH = 300;
  const off = document.createElement('canvas');
  off.width = sampleW;
  off.height = sampleH;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  drawVectorShape(ctx, kind, sampleW, sampleH);
  const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
  const candidates: Array<{ nx: number; ny: number }> = [];

  for (let y = 0; y < sampleH; y += 3) {
    for (let x = 0; x < sampleW; x += 3) {
      const alpha = data[(y * sampleW + x) * 4 + 3];
      if (alpha > 110) {
        candidates.push({ nx: x / sampleW, ny: y / sampleH });
      }
    }
  }

  if (candidates.length === 0) return [];

  // Deterministic spread sampling across candidate points
  const result: Array<{ nx: number; ny: number }> = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(((i * 7919) % candidates.length));
    result.push(candidates[idx]);
  }
  return result;
}

export default function ParticleCloudSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShape, setActiveShape] = useState<ShapeKind>(0);
  const activeShapeRef = useRef<ShapeKind>(0);
  const userPinnedShapeRef = useRef(false);
  const targetsByShapeRef = useRef<Record<ShapeKind, Array<{ nx: number; ny: number }>>>({
    0: [],
    1: [],
    2: [],
  });
  const particlesRef = useRef<Particle[]>([]);
  const specksRef = useRef<AmbientSpeck[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const applyTargets = (kind: ShapeKind, w: number, h: number) => {
    const coords = targetsByShapeRef.current[kind];
    if (!coords || coords.length === 0) return;

    particlesRef.current.forEach((p, idx) => {
      const pt = coords[idx % coords.length];
      p.tx = pt.nx * w;
      p.ty = pt.ny * h;
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!section || !canvas || !container) return;

    const COUNT = 900;
    targetsByShapeRef.current = {
      0: sampleShapeNormalized(0, COUNT),
      1: sampleShapeNormalized(1, COUNT),
      2: sampleShapeNormalized(2, COUNT),
    };

    const rect = container.getBoundingClientRect();
    const initW = Math.max(rect.width, 320);
    const initH = Math.max(rect.height, 360);

    const initialTargets = targetsByShapeRef.current[0];
    particlesRef.current = Array.from({ length: COUNT }, (_, i) => {
      const pt = initialTargets[i % Math.max(initialTargets.length, 1)] || {
        nx: 0.5,
        ny: 0.5,
      };
      const isOrange = i % 10 === 0; // 10% brand orange #FD9800, 90% muted grey #8A8883
      return {
        x: pt.nx * initW + (Math.sin(i * 1.7) * 28),
        y: pt.ny * initH + (Math.cos(i * 2.3) * 28),
        vx: 0,
        vy: 0,
        tx: pt.nx * initW,
        ty: pt.ny * initH,
        radius: isOrange ? 2.4 : 1.75,
        color: isOrange ? '#FD9800' : '#8A8883',
        seed: i,
      };
    });

    specksRef.current = Array.from({ length: 54 }, (_, i) => ({
      x: ((i * 73) % 100) / 100 * initW,
      y: ((i * 41) % 100) / 100 * initH,
      vx: ((i % 2 === 0 ? 1 : -1) * 0.18),
      vy: ((i % 3 === 0 ? 1 : -1) * 0.14),
      r: 1 + (i % 2) * 0.6,
      alpha: 0.16 + (i % 4) * 0.05,
    }));

    const syncSize = () => {
      const box = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(box.width, 300);
      const h = Math.max(box.height, 340);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      applyTargets(activeShapeRef.current, w, h);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let isVisible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const renderFrame = () => {
      const ctx = canvas.getContext('2d');
      if (ctx && isVisible) {
        const box = container.getBoundingClientRect();
        const w = box.width;
        const h = box.height;
        ctx.clearRect(0, 0, w, h);

        // Ambient specks
        specksRef.current.forEach((s) => {
          if (!prefersReduced) {
            s.x += s.vx;
            s.y += s.vy;
            if (s.x < 0) s.x = w;
            if (s.x > w) s.x = 0;
            if (s.y < 0) s.y = h;
            if (s.y > h) s.y = 0;
          }
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = '#8A8883';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.globalAlpha = 1;
        const ptr = pointerRef.current;
        const shatterRadius = 122;

        particlesRef.current.forEach((p) => {
          if (prefersReduced) {
            p.x = p.tx;
            p.y = p.ty;
          } else {
            // Spring back to target silhouette
            p.vx += (p.tx - p.x) * 0.065;
            p.vy += (p.ty - p.y) * 0.065;

            // Cursor radial shatter repulsion
            if (ptr.active) {
              const dx = p.x - ptr.x;
              const dy = p.y - ptr.y;
              const dist = Math.hypot(dx, dy);
              if (dist < shatterRadius && dist > 0.001) {
                const strength = (1 - dist / shatterRadius) * 14;
                p.vx += (dx / dist) * strength + Math.cos(p.seed) * 1.1;
                p.vy += (dy / dist) * strength + Math.sin(p.seed) * 1.1;
              }
            }

            p.vx *= 0.83;
            p.vy *= 0.83;
            p.x += p.vx;
            p.y += p.vy;
          }

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    // ScrollTrigger cycles shape automatically unless user clicked one
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 45%',
          onUpdate: (self) => {
            if (userPinnedShapeRef.current) return;
            const idx = Math.min(2, Math.floor(self.progress * 3)) as ShapeKind;
            if (idx !== activeShapeRef.current) {
              activeShapeRef.current = idx;
              setActiveShape(idx);
              const box = container.getBoundingClientRect();
              applyTargets(idx, box.width, box.height);
            }
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mm.revert();
    };
  }, []);

  const handleSelectShape = (kind: ShapeKind) => {
    userPinnedShapeRef.current = true;
    activeShapeRef.current = kind;
    setActiveShape(kind);
    const container = containerRef.current;
    if (container) {
      const box = container.getBoundingClientRect();
      applyTargets(kind, box.width, box.height);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      id="ai-cloud"
      data-theme="light"
      className="border-b border-[#1B1B1D]/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
              03 // AI &amp; CLOUD ENGINEERING
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-5xl lg:text-[3.5rem]">
              AI &amp; Cloud as the material. Engineering gives it{' '}
              <span className="text-[#FD9800]">shape.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#55534F] sm:text-lg">
              From fine-tuned RoBERTa NLP pipelines and agentic systems to Terraform-provisioned
              ECS Fargate clusters and PrivateLink VPC topologies — raw compute only matters when
              shaped into resilient architecture.
            </p>

            {/* Shape Morph Controls */}
            <div className="mt-8 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#55534F]">
                Select Silhouette · Hover Canvas to Shatter
              </p>
              <div className="flex flex-wrap gap-2">
                {shapes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectShape(s.id)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      activeShape === s.id
                        ? 'border-[#1B1B1D] bg-[#1B1B1D] text-[#F6F5F1]'
                        : 'border-[#1B1B1D]/20 bg-white text-[#1B1B1D] hover:border-[#FD9800]'
                    }`}
                  >
                    <span className="tabular-nums mr-1.5 text-[#FD9800]">
                      {s.code}
                    </span>
                    {s.label}
                  </button>
                ))}
              </div>
              <p className="font-mono text-xs text-[#55534F]">
                {shapes[activeShape].caption}
              </p>
            </div>

            <div className="mt-8">
              <RollingButton
                label="Explore Dial Showcase"
                href="#showcase-dial"
                variant="dark"
                arrow="↓"
              />
            </div>
          </div>

          {/* Right Column — Interactive HTML5 Canvas Particle Stage */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-[#1B1B1D]/15 bg-[#EFECE5] sm:h-[460px]"
            >
              <canvas
                ref={canvasRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                aria-label={`Interactive particle cloud forming ${shapes[activeShape].label}`}
                className="block h-full w-full cursor-crosshair touch-none"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#55534F]">
                <span className="rounded-full border border-[#1B1B1D]/12 bg-white/90 px-3 py-1 text-[#1B1B1D]">
                  900 PARTICLES · SPRING PHYSICS
                </span>
                <span className="rounded-full border border-[#1B1B1D]/12 bg-white/90 px-3 py-1 text-[#1B1B1D]">
                  MOVE CURSOR TO SCATTER
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
