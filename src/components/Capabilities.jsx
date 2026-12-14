import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useContent } from '../context/contentStore';
import { defaultContent } from '../data/defaultContent';

const DEFAULT_DESCRIPTIONS = Object.fromEntries(
  defaultContent.capabilities.items.map((item) => [item.number, item.description])
);

const Capabilities = () => {
  const { content } = useContent();
  const { capabilities } = content;
  const shouldReduceMotion = useReducedMotion();

  const [openNumber, setOpenNumber] = useState(
    () => capabilities.items?.[0]?.number ?? '01'
  );

  const handleToggle = (number) => {
    setOpenNumber((prev) => (prev === number ? null : number));
  };

  return (
    <section
      id="kapabilitas"
      className="relative py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {capabilities.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {capabilities.badge}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight">
              {capabilities.heading}
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
            01 — 06 // AR &amp; MULTIMEDIA
          </span>
        </div>

        {/* 6-Cell Numbered Industrial Grid (Single-Open Accordion) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {capabilities.items.map((item, idx) => {
            const isOpen = openNumber === item.number;
            const panelId = `capability-panel-${item.number}`;
            const description =
              item.description?.trim() ||
              DEFAULT_DESCRIPTIONS[item.number] ||
              'Deskripsi kapabilitas belum tersedia.';

            return (
              <motion.button
                key={item.number}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.number)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.2, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }
                }
                className={`group relative text-left w-full p-6 sm:p-8 border-r border-b border-border flex flex-col justify-between min-h-[140px] transition-colors duration-fast focus-visible:z-20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-line-light focus-visible:outline-offset-2 ${
                  isOpen ? 'bg-bg z-10' : 'bg-surface hover:bg-bg'
                }`}
              >
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px border border-line-light z-10"
                  />
                )}

                <span className="flex items-center justify-between w-full mb-6">
                  <span
                    className={`font-mono text-xs uppercase tracking-widest transition-colors duration-fast ${
                      isOpen
                        ? 'text-text-primary'
                        : 'text-text-muted group-hover:text-text-primary'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-sm leading-none select-none transition-colors duration-fast ${
                      isOpen
                        ? 'text-text-primary'
                        : 'text-text-muted group-hover:text-text-primary'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </span>

                <span className="block w-full">
                  <span className="block font-sans font-bold text-lg sm:text-xl text-text-primary tracking-tight">
                    {item.title}
                  </span>

                  <span
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-2.5 visible'
                        : 'grid-rows-[0fr] opacity-0 mt-0 invisible'
                    }`}
                  >
                    <span className="min-h-0 overflow-hidden block">
                      <span className="font-sans text-xs text-text-secondary leading-relaxed line-clamp-3">
                        {description}
                      </span>
                    </span>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
