import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-hairline bg-subtle/50 text-ink-secondary">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <a href="#home" className="inline-flex items-baseline gap-0.5 text-ink">
            <span className="font-serif italic text-xl">N</span>
            <span className="font-sans font-semibold text-lg">C</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent ml-0.5" />
          </a>
          <span className="text-hairline">|</span>
          <span className="text-xs font-mono text-ink-muted">
            © {new Date().getFullYear()} Nnanyere Clinton Uzoma
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono">
          <a href="#about" className="hover:text-ink transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-ink transition-colors">
            Work
          </a>
          <a href="#skills" className="hover:text-ink transition-colors">
            Stack
          </a>
          <a href="#contact" className="hover:text-ink transition-colors">
            Contact
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
