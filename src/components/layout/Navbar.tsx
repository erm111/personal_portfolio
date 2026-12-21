import React, { useEffect, useState } from 'react';
import { Menu, X, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const navLinks = [
  { href: '#about', index: '01', label: 'About' },
  { href: '#projects', index: '02', label: 'Work' },
  { href: '#skills', index: '03', label: 'Stack' },
  { href: '#contact', index: '04', label: 'Contact' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-hairline'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        {/* Editorial Monogram */}
        <a
          href="#home"
          className="group inline-flex items-baseline gap-0.5 text-ink focus:outline-none"
        >
          <span className="font-serif italic text-2xl tracking-tight">N</span>
          <span className="font-sans font-semibold text-xl tracking-tight">C</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent ml-0.5 transition-transform duration-300 group-hover:scale-125" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-hairline bg-surface/80 px-2 py-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              <span className="font-mono text-[10px] text-ink-muted group-hover:text-accent transition-colors">
                {item.index}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="https://github.com/erm111"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/nnanyere-uzoma-004136203/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <ThemeToggle />
          <a
            href="#contact"
            className="ml-1 inline-flex items-center gap-1 rounded-full bg-ink text-canvas px-4 py-2 text-xs font-medium tracking-wide hover:bg-accent hover:text-white transition-colors"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-ink/40 transition-colors"
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-b border-hairline bg-canvas/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 py-4 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between py-3 border-b border-hairline/60 last:border-b-0 text-ink hover:text-accent transition-colors"
              >
                <span className="text-base font-medium">{item.label}</span>
                <span className="font-mono text-xs text-ink-muted">{item.index}</span>
              </a>
            ))}
            <div className="pt-4 flex items-center gap-4 text-sm text-ink-secondary">
              <a
                href="https://github.com/erm111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nnanyere-uzoma-004136203/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
