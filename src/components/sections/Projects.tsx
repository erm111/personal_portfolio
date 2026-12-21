import React, { useState } from 'react';
import { ArrowUpRight, Github, Lock, Users, FileSpreadsheet, Clock, ShieldCheck } from 'lucide-react';
import ecommerceShot from '../../assets/images/demos/ecommerce.png';
import taskboardShot from '../../assets/images/demos/taskboard.png';
import votingShot from '../../assets/images/demos/voting.png';
import brticketsShot from '../../assets/images/demos/brtickets.png';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Reveal } from '../ui/Reveal';

type Category = 'All' | 'Dashboards' | 'Full Stack' | 'Web3';

type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  image?: string;
  category: Exclude<Category, 'All'>;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
  isPrivate?: boolean;
  featured?: boolean;
};

const REPO = 'https://github.com/erm111/personal_portfolio/tree/main/public/demos';

const projects: Project[] = [
  {
    id: 'cbt-platform',
    index: '01',
    title: 'XYZ & RJBS — CBT Admin & Teachers Dashboard',
    subtitle: 'Institutional Exam Console · Live Monitoring · ~100 LAN Clients',
    description:
      'Self-hosted Computer-Based Testing platform built for XYZ Technologies and Ray Jacobs Boarding School (private institutional deployment). Features dedicated admin and teachers dashboards for authoring exams, monitoring live sessions, and exporting results—paired with an offline-first timed examination interface.',
    highlights: [
      'Live candidate monitoring, heartbeat status & single-session enforcement',
      'Teachers & admin question bank with PDF import, diagrams & LaTeX/KaTeX math',
      'Global exam toggle, configurable timers, bulk reg-number hub & CSV result exports',
    ],
    category: 'Dashboards',
    technologies: ['JavaScript', 'HTML/CSS', 'KaTeX', 'PHP', 'MySQL'],
    isPrivate: true,
    featured: true,
  },
  {
    id: 'taskboard',
    index: '02',
    title: 'Task Management System',
    subtitle: 'Kanban Dashboard · Realtime Activity',
    description:
      'Collaborative Kanban workspace with drag-and-drop columns, priority tagging, and a streaming team activity feed.',
    image: taskboardShot,
    category: 'Dashboards',
    technologies: ['React', 'WebSocket', 'PHP', 'MySQL'],
    liveLink: '/demos/taskboard/index.html',
    githubLink: `${REPO}/taskboard`,
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'E-Commerce Platform',
    subtitle: 'Storefront · Inventory · Checkout',
    description:
      'MERN-style storefront with live product filtering, dynamic inventory state, a slide-over cart drawer, and an end-to-end checkout flow.',
    image: ecommerceShot,
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveLink: '/demos/ecommerce/index.html',
    githubLink: `${REPO}/ecommerce`,
  },
  {
    id: 'voting',
    index: '04',
    title: 'Blockchain Voting System',
    subtitle: 'Ethereum · Official Dashboard · On-Chain Ballots',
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
    category: 'Full Stack',
    technologies: ['PHP', 'JavaScript', 'SCSS', 'MySQL'],
    liveLink: '/demos/brtickets/index.html',
    githubLink: 'https://github.com/erm111/BRTickets-main',
  },
];

const categories: Category[] = ['All', 'Dashboards', 'Full Stack', 'Web3'];

const CbtDashboardPreview = () => (
  <div className="h-full w-full bg-canvas p-4 sm:p-5 flex flex-col justify-between gap-4 text-left">
    {/* Top KPI Bar */}
    <div className="grid grid-cols-3 gap-2.5">
      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="flex items-center justify-between text-ink-muted">
          <span className="font-mono text-[10px] uppercase">Online Now</span>
          <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="mt-1.5 font-mono text-lg font-semibold text-ink">94 / 100</div>
        <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono">
          LAN Heartbeat Active
        </div>
      </div>

      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="flex items-center justify-between text-ink-muted">
          <span className="font-mono text-[10px] uppercase">Question Bank</span>
          <FileSpreadsheet className="h-3.5 w-3.5 text-accent" />
        </div>
        <div className="mt-1.5 font-mono text-lg font-semibold text-ink">18 Subjects</div>
        <div className="text-[10px] text-ink-muted font-mono">PDF Import · KaTeX</div>
      </div>

      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="flex items-center justify-between text-ink-muted">
          <span className="font-mono text-[10px] uppercase">Exam Timer</span>
          <Clock className="h-3.5 w-3.5 text-accent" />
        </div>
        <div className="mt-1.5 font-mono text-lg font-semibold text-ink">01:30:00</div>
        <div className="text-[10px] text-ink-muted font-mono">Global Switch: ON</div>
      </div>
    </div>

    {/* Simulated Live Candidate & Teacher Control Table */}
    <div className="rounded-lg border border-hairline bg-surface overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-hairline bg-subtle/60">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
          Admin &amp; Teachers Console — Live Session Ledger
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
          <ShieldCheck className="h-3 w-3" /> Single-Session Lock
        </span>
      </div>
      <div className="divide-y divide-hairline/70 font-mono text-[11px]">
        <div className="grid grid-cols-12 px-3.5 py-2 text-ink-secondary">
          <span className="col-span-3 text-ink font-medium">RJBS-40218</span>
          <span className="col-span-4 truncate">Mathematics (SS3)</span>
          <span className="col-span-3 text-emerald-700 dark:text-emerald-400">In Progress</span>
          <span className="col-span-2 text-right text-ink">38/50</span>
        </div>
        <div className="grid grid-cols-12 px-3.5 py-2 text-ink-secondary">
          <span className="col-span-3 text-ink font-medium">RJBS-40219</span>
          <span className="col-span-4 truncate">Physics · Diagrams</span>
          <span className="col-span-3 text-emerald-700 dark:text-emerald-400">Auto-Saved</span>
          <span className="col-span-2 text-right text-ink">44/50</span>
        </div>
        <div className="grid grid-cols-12 px-3.5 py-2 text-ink-secondary">
          <span className="col-span-3 text-ink font-medium">XYZ-10842</span>
          <span className="col-span-4 truncate">Chemistry · KaTeX</span>
          <span className="col-span-3 text-ink-muted">Submitted</span>
          <span className="col-span-2 text-right text-accent font-medium">92%</span>
        </div>
      </div>
    </div>

    {/* Bottom Role Capabilities Strip */}
    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-ink-muted">
      <span>ROLES: SUPER ADMIN · SUBJECT TEACHERS · CANDIDATES</span>
      <span className="text-ink-secondary">CSV EXPORT · FORCE LOGOUT · BULK REG HUB</span>
    </div>
  </div>
);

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
              Dashboards &amp;{' '}
              <span className="font-serif italic font-normal">shipped systems.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary max-w-xl">
              Production institutional platforms and interactive browser demos—spanning
              admin &amp; teacher dashboards, realtime workspaces, and full-stack apps.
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
                {/* Browser-Framed Preview */}
                <div className="lg:col-span-7 p-4 sm:p-6 bg-subtle/70 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-center">
                  <div className="rounded-xl overflow-hidden border border-hairline bg-canvas shadow-sm">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-hairline bg-surface">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                        <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                      </div>
                      <span className="font-mono text-[10px] text-ink-muted truncate max-w-[220px]">
                        {leadProject.isPrivate
                          ? 'internal-lan://cbt-console/admin/dashboard'
                          : leadProject.liveLink}
                      </span>
                      {leadProject.isPrivate ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
                          <Lock className="h-2.5 w-2.5" />
                          PRIVATE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          LIVE
                        </span>
                      )}
                    </div>
                    <div className="min-h-[260px] sm:aspect-[16/10] overflow-hidden bg-subtle">
                      {leadProject.image ? (
                        <img
                          src={leadProject.image}
                          alt={leadProject.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <CbtDashboardPreview />
                      )}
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

                    <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
                      {leadProject.description}
                    </p>

                    {leadProject.highlights && (
                      <ul className="mt-4 space-y-1.5 text-xs text-ink-secondary">
                        {leadProject.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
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

                  <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                    {leadProject.isPrivate ? (
                      <>
                        <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-subtle px-4 py-2 text-xs font-mono text-ink-secondary">
                          <Lock className="h-3.5 w-3.5 text-accent" />
                          <span>Private Institutional Use</span>
                        </span>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent transition-colors"
                        >
                          <span>Request Walkthrough</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </>
                    ) : (
                      <>
                        {leadProject.liveLink && (
                          <a
                            href={leadProject.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-ink text-canvas px-5 py-2.5 text-xs font-medium tracking-wide hover:bg-accent hover:text-white transition-colors"
                          >
                            <span>Launch Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {leadProject.githubLink && (
                          <a
                            href={leadProject.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                          >
                            <Github className="h-4 w-4" />
                            <span>Source Code</span>
                          </a>
                        )}
                      </>
                    )}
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
                          {project.isPrivate ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
                              <Lock className="h-2.5 w-2.5" />
                              PRIVATE
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              LIVE
                            </span>
                          )}
                        </div>
                        <div className="aspect-[16/10] overflow-hidden bg-subtle">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                          ) : (
                            <CbtDashboardPreview />
                          )}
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
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Source</span>
                          </a>
                        )}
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
