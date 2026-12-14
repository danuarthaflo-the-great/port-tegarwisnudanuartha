import { motion } from 'framer-motion';
import { useContent } from '../context/contentStore';

const Capabilities = () => {
  const { content } = useContent();
  const { capabilities } = content;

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

        {/* 6-Cell Numbered Industrial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {capabilities.items.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.2, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="group p-6 sm:p-8 bg-surface border-r border-b border-border flex flex-col justify-between min-h-[140px] hover:bg-bg transition-colors duration-fast"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-widest text-text-muted group-hover:text-text-primary transition-colors duration-fast">
                  {item.number}
                </span>
                <span
                  aria-hidden="true"
                  className="w-2 h-2 border border-border group-hover:border-line-light group-hover:bg-text-primary transition-colors duration-fast"
                />
              </div>
              <h3 className="font-sans font-bold text-lg sm:text-xl text-text-primary tracking-tight">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
