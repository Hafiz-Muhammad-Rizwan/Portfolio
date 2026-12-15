'use client';

const topRibbonItems = [
  'AWS Cloud Architecture',
  'Terraform IaC',
  'CI/CD Pipelines',
  'ECS Fargate & PrivateLink',
  'AWS WAF & JA3',
  'Zero-Downtime Deploys',
];

const bottomRibbonItems = [
  'Spring Boot',
  'Next.js',
  'Flutter',
  'Agentic AI',
  'Docker & GitLab CI',
  'PostgreSQL & MongoDB',
];

function RibbonTrack({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`marquee-track-x ${reverse ? 'marquee-track-x--reverse' : ''}`}>
      {repeated.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="inline-flex items-center gap-6 px-4 text-sm font-bold uppercase tracking-[0.14em] sm:text-base"
        >
          <span>{item}</span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#FD9800]"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export default function MarqueeTapes() {
  return (
    <div className="marquee-stage" aria-label="Core engineering capabilities">
      <div className="sr-only">
        Core capabilities: {[...topRibbonItems, ...bottomRibbonItems].join(', ')}.
      </div>
      <div className="marquee-ribbon marquee-ribbon--dark" aria-hidden="true">
        <RibbonTrack items={topRibbonItems} />
      </div>
      <div className="marquee-ribbon marquee-ribbon--paper" aria-hidden="true">
        <RibbonTrack items={bottomRibbonItems} reverse />
      </div>
    </div>
  );
}
