import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import portfolioImage from '../../assets/images/portfolio.png';
import { MagneticButton } from '../ui/MagneticButton';
import { Marquee } from '../ui/Marquee';

const marqueeItems = [
  'React & TypeScript',
  'MERN Architecture',
  'Node.js & Express',
  'PHP & MySQL Systems',
  'Solidity & Ethers.js',
  'Realtime WebSockets',
  'REST & GraphQL APIs',
  'Responsive UI Craft',
];

const Hero = () => {
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} WAT`);
      } catch {
        setLocalTime('WAT (UTC+1)');
      }
    };

    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative pt-24 sm:pt-28 bg-architectural">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-hairline text-xs font-mono text-ink-secondary">
          <div className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
            </span>
            <span className="uppercase tracking-[0.14em] text-ink">
              Available for select projects
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              Imo, Nigeria
            </span>
            {localTime && (
              <span className="hidden sm:inline text-ink-muted">{localTime}</span>
            )}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Headline & Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-5">
              Nnanyere Clinton Uzoma — Full Stack Engineer
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.03] text-ink mb-7">
              Building resilient web products with{' '}
              <span className="font-serif italic font-normal text-accent">
                considered
              </span>{' '}
              craft.
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl mb-10">
              Full-stack engineer specializing in React, the MERN stack, and PHP/MySQL
              systems. I turn complex product requirements into fast, maintainable
              applications—from database schema to final pixel.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <MagneticButton
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink text-canvas px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-accent hover:text-white transition-colors"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-6 py-3.5 text-sm font-medium text-ink hover:border-ink/50 transition-colors"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 border-t border-hairline pt-6 gap-4 max-w-lg">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                  03<span className="text-accent">+</span>
                </div>
                <div className="text-xs text-ink-muted mt-1">Years shipping</div>
              </div>
              <div className="border-l border-hairline pl-4">
                <div className="font-mono text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                  05
                </div>
                <div className="text-xs text-ink-muted mt-1">Live interactive demos</div>
              </div>
              <div className="border-l border-hairline pl-4">
                <div className="font-mono text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                  E2E
                </div>
                <div className="text-xs text-ink-muted mt-1">Frontend to DB</div>
              </div>
            </div>
          </div>

          {/* Right Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="border border-hairline bg-surface p-3 rounded-2xl">
              <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-subtle">
                <img
                  src={portfolioImage}
                  alt="Nnanyere Clinton Uzoma portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-4">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/90">
                    <span>Nnanyere Clinton</span>
                    <span>MERN · PHP</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 px-1.5 flex items-center justify-between text-xs font-mono text-ink-muted">
                <span>PORTFOLIO / EDITION 2026</span>
                <span className="text-accent">01 — 05</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Capability Ticker */}
      <Marquee items={marqueeItems} />
    </section>
  );
};

export default Hero;
