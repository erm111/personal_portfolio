import React from 'react';

interface MarqueeProps {
  items: string[];
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ items, className = '' }) => {
  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee-track marquee-mask overflow-hidden select-none border-y border-hairline bg-subtle/60 py-3.5 ${className}`}
      aria-label="Core engineering capabilities"
    >
      <div className="marquee-content flex w-max animate-marquee items-center">
        {doubled.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-secondary px-6">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
};
