import React, { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import ecommerceShot from '../../assets/images/demos/ecommerce.png';
import taskboardShot from '../../assets/images/demos/taskboard.png';
import dashboardShot from '../../assets/images/demos/dashboard.png';
import votingShot from '../../assets/images/demos/voting.png';
import brticketsShot from '../../assets/images/demos/brtickets.png';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Reveal } from '../ui/Reveal';

type Category = 'All' | 'Full Stack' | 'Web3' | 'PHP & SQL';

type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: Exclude<Category, 'All'>;
  technologies: string[];
  liveLink: string;
  githubLink: string;
  featured?: boolean;
};

const REPO = 'https://github.com/erm111/personal_portfolio/tree/main/public/demos';

const projects: Project[] = [
  {
    id: 'ecommerce',
    index: '01',
    title: 'E-Commerce Platform',
    subtitle: 'Storefront · Inventory · Checkout',
    description:
      'MERN-style storefront with live product filtering, dynamic inventory state, a slide-over cart drawer, and an end-to-end checkout flow.',
    image: ecommerceShot,
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveLink: '/demos/ecommerce/index.html',
    githubLink: `${REPO}/ecommerce`,
    featured: true,
  },
  {
    id: 'taskboard',
    index: '02',
    title: 'Task Management System',
    subtitle: 'Kanban · Realtime Activity',
    description:
      'Collaborative Kanban workspace with drag-and-drop columns, priority tagging, and a streaming team activity feed.',
    image: taskboardShot,
    category: 'PHP & SQL',
    technologies: ['React', 'WebSocket', 'PHP', 'MySQL'],
    liveLink: '/demos/taskboard/index.html',
    githubLink: `${REPO}/taskboard`,
    featured: true,
  },
  {
    id: 'dashboard',
    index: '03',
    title: 'Social Media Dashboard',
    subtitle: 'Analytics · Live Telemetry',
    description:
      'Analytics console featuring animated charts, KPI sparklines, platform breakdown donuts, and a live event stream.',
    image: dashboardShot,
    category: 'Full Stack',
    technologies: ['React', 'Express', 'MongoDB', 'Chart.js'],
    liveLink: '/demos/dashboard/index.html',
    githubLink: `${REPO}/dashboard`,
    featured: true,
  },
  {
    id: 'voting',
    index: '04',
    title: 'Blockchain Voting System',
    subtitle: 'Ethereum · On-Chain Ballots',
    description:
      'Decentralized university election platform with matric-number sign-in, verifiable on-chain ballots, an official console, and a live vote ledger.',
    image: votingShot,
    category: 'Web3',
    technologies: ['Solidity', 'Hardhat', 'Ethers.js', 'React'],
    liveLink: '/demos/voting/index.html',
    githubLink: 'https://github.com/erm111/Blockchain-Voting-System',
  },
  {
    id: 'brtickets',
    index: '05',
    title: 'BRTickets — Bus Booking',
    subtitle: 'Transit · Seat Map · QR E-Ticket',
    description:
      'End-to-end bus ticket reservation system with route search, trip comparison, an interactive seat map, and instant QR e-tickets.',
    image: brticketsShot,
    category: 'PHP & SQL',
    technologies: ['PHP', 'JavaScript', 'SCSS', 'MySQL'],
    liveLink: '/demos/brtickets/index.html',
    githubLink: 'https://github.com/erm111/BRTickets-main',
  },
];

const categories: Category[] = ['All', 'Full Stack', 'PHP & SQL', 'Web3'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const leadProject = filtered[0];
  const restProjects = filtered.slice(1);

  return (
    <section id="projects" className="py-24 sm:py-32 border-b border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Mobbin-style Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 / Selected Work
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink">
              Interactive{' '}
              <span className="font-serif italic font-normal">live demos.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary max-w-xl">
              Every project below ships with a working browser demo—open any card to
              inspect the UX and engineering firsthand.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-hairline bg-surface p-1"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                      active
                        ? 'bg-ink text-canvas'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Lead Featured Editorial Split Card */}
        {leadProject && (
          <Reveal className="mb-8">
            <SpotlightCard className="group rounded-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Browser-Framed Screenshot */}
                <div className="lg:col-span-7 p-4 sm:p-6 bg-subtle/70 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-center">
                  <div className="rounded-xl overflow-hidden border border-hairline bg-canvas shadow-sm">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-hairline bg-surface">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                      </div>
                      <span className="font-mono text-[10px] text-ink-muted truncate max-w-[200px]">
                        {leadProject.liveLink}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        LIVE
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden bg-subtle">
                      <img
                        src={leadProject.image}
                        alt={leadProject.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-ink-muted mb-5">
                      <span>{leadProject.index} / FEATURED</span>
                      <span className="text-accent">{leadProject.category}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                      {leadProject.title}
                    </h3>
                    <p className="font-mono text-xs text-ink-muted mt-1.5">
                      {leadProject.subtitle}
                    </p>

                    <p className="mt-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                      {leadProject.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {leadProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-hairline bg-canvas text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={leadProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink text-canvas px-5 py-2.5 text-xs font-medium tracking-wide hover:bg-accent hover:text-white transition-colors"
                    >
                      <span>Launch Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={leadProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        )}

        {/* Secondary 2-Column Editorial Grid */}
        {restProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {restProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 70}>
                <SpotlightCard className="group rounded-2xl h-full">
                  <div className="flex flex-col h-full">
                    {/* Framed Preview */}
                    <div className="p-4 bg-subtle/60 border-b border-hairline">
                      <div className="rounded-lg overflow-hidden border border-hairline bg-canvas">
                        <div className="flex items-center justify-between px-3 py-1.5 border-b border-hairline bg-surface">
                          <span className="font-mono text-[10px] text-ink-muted">
                            {project.index} · {project.category}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            LIVE
                          </span>
                        </div>
                        <div className="aspect-[16/10] overflow-hidden bg-subtle">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[11px] text-ink-muted mt-1">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded-md border border-hairline bg-canvas text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-6 flex items-center justify-between border-t border-hairline/70 mt-6">
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
