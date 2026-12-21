import React from 'react';
import { Reveal } from '../ui/Reveal';

const skillGroups = [
  {
    index: '01',
    category: 'Frontend',
    note: 'Interactive interfaces & design systems',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'Next.js'],
  },
  {
    index: '02',
    category: 'Backend',
    note: 'APIs, auth & realtime services',
    items: ['Node.js', 'Express', 'PHP', 'RESTful APIs', 'GraphQL'],
  },
  {
    index: '03',
    category: 'Database',
    note: 'Relational, document & caching layers',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    index: '04',
    category: 'Tools & Cloud',
    note: 'Shipping, containers & CI workflows',
    items: ['Git', 'Docker', 'AWS', 'Firebase', 'Vercel'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 sm:py-32 border-b border-hairline bg-subtle/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Header */}
          <div className="lg:col-span-4">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                03 / Technical Stack
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-ink">
                Tools I reach for in{' '}
                <span className="font-serif italic font-normal">production.</span>
              </h2>
              <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
                Pragmatic, battle-tested technologies chosen for maintainability,
                developer ergonomics, and speed to ship.
              </p>
            </Reveal>
          </div>

          {/* Swiss Ledger Matrix */}
          <div className="lg:col-span-8 border-t border-hairline">
            {skillGroups.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={idx * 60}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-7 border-b border-hairline items-start hover:bg-surface/60 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
              >
                <div className="sm:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">{group.index}</span>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {group.category}
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-xs text-ink-muted">{group.note}</p>
                </div>

                <div className="sm:col-span-7 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
