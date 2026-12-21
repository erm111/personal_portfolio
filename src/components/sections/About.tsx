import React from 'react';
import { Reveal } from '../ui/Reveal';

const disciplines = [
  {
    index: '01',
    title: 'Frontend Architecture',
    detail:
      'Component systems in React and TypeScript with crisp state management, accessibility, and responsive ergonomics.',
  },
  {
    index: '02',
    title: 'Backend & APIs',
    detail:
      'Scalable REST and GraphQL services in Node.js, Express, and PHP engineered for predictable latency and clean contracts.',
  },
  {
    index: '03',
    title: 'Data Modeling',
    detail:
      'Relational and document schemas across MySQL, PostgreSQL, MongoDB, and Redis tuned for real production queries.',
  },
  {
    index: '04',
    title: 'End-to-End Delivery',
    detail:
      'From initial prototype to deployment—shipping tested, maintainable web applications with zero handoff friction.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 border-b border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Sticky Editorial Index */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                01 / About
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-ink">
                Engineering clarity over{' '}
                <span className="font-serif italic font-normal">complexity.</span>
              </h2>
            </Reveal>
          </div>

          {/* Narrative + Architectural 2x2 Grid */}
          <div className="lg:col-span-8">
            <Reveal delay={80}>
              <p className="text-lg sm:text-xl text-ink leading-relaxed mb-6">
                With 3+ years of hands-on experience in React and the MERN stack, I
                build full-stack web applications that pair solid engineering with
                calm, intuitive user experiences.
              </p>
              <p className="text-base text-ink-secondary leading-relaxed mb-12">
                My background also spans PHP, MySQL, and Solidity—allowing me to step
                comfortably into legacy stacks, greenfield SaaS products, or
                decentralized prototypes without losing momentum.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline">
              {disciplines.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={120 + idx * 60}
                  className="border-r border-b border-hairline p-6 sm:p-7 bg-surface/50 hover:bg-surface transition-colors"
                >
                  <span className="font-mono text-xs text-accent">{item.index}</span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
