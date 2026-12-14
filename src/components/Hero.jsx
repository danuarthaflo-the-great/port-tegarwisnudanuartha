import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { useContent } from '../context/contentStore';
import { ViewfinderBrackets, Crosshair } from './ViewfinderBrackets';
import { TDotMark } from './TDotLogo';

const Hero = () => {
  const { content } = useContent();
  const { hero } = content;

  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 72,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-[104px] pb-16 sm:pb-24 bg-bg border-b border-border overflow-hidden"
    >
      {/* Subtle Industrial Grid + Noise */}
      <div aria-hidden="true" className="absolute inset-0 bg-industrial-grid opacity-45 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-noise-overlay pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 relative z-10">
        {/* Viewfinder Frame */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative border border-border bg-surface/85 p-6 sm:p-10 md:p-14"
        >
          <ViewfinderBrackets size="lg" bright />

          {/* Crosshair Registration Marks */}
          <Crosshair size={14} className="hidden sm:block absolute top-1/2 left-4 -translate-y-1/2 opacity-50" />
          <Crosshair size={14} className="hidden sm:block absolute top-1/2 right-4 -translate-y-1/2 opacity-50" />

          {/* Top HUD Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {hero.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-text-secondary">
                {hero.monoLabel}
              </span>
            </div>

            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-text-muted">
              <TDotMark size={16} className="text-text-primary" />
              <span>{hero.owner}</span>
              <span className="hidden sm:inline text-border">|</span>
              <span className="hidden sm:inline">{hero.location}</span>
            </div>
          </div>

          {/* Center Reticle + Core Copy */}
          <div className="relative sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-9 space-y-6">
                <h1 className="font-sans font-extrabold text-4xl sm:text-6xl lg:text-[68px] text-text-primary leading-[1.02] tracking-tightest">
                  {hero.title}
                </h1>

                <p className="font-sans text-lg sm:text-2xl font-semibold text-text-primary tracking-tight max-w-2xl">
                  {hero.tagline}
                </p>

                <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-text-secondary">
                  {hero.subtitle}
                </p>
              </div>

              {/* Signature T-dot Monochrome Viewfinder Emblem */}
              <div className="hidden lg:flex lg:col-span-3 justify-end">
                <div className="relative w-32 h-32 border border-border bg-bg flex flex-col items-center justify-center p-4">
                  <ViewfinderBrackets size="sm" />
                  <TDotMark size={52} className="text-text-primary" />
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    T-DOT // V2
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#proyek"
                onClick={scrollToSection('proyek')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-text-primary hover:text-bg transition-colors duration-fast"
              >
                <span>{hero.ctaPrimary}</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>

              <a
                href="#demo-pertama"
                onClick={scrollToSection('demo-pertama')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-border text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:border-line-light hover:bg-text-primary hover:text-bg transition-colors duration-fast"
              >
                <Play size={13} aria-hidden="true" />
                <span>{hero.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Bottom Viewfinder Telemetry Bar */}
          <div className="mt-8 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-text-muted">
            <span>SYS // AR PORTFOLIO</span>
            <span>WEBAR · UNITY · INTERACTIVE MULTIMEDIA</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
