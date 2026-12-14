import { motion } from 'framer-motion';
import { useContent } from '../context/contentStore';

const Skills = () => {
  const { content } = useContent();
  const { tools } = content;

  return (
    <section
      id="tools"
      className="relative py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {tools.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {tools.badge}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight">
              {tools.heading}
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
            TECH SPEC // STACK
          </span>
        </div>

        {/* Categorized Mono Rows */}
        <div className="border border-border bg-surface divide-y divide-border">
          {tools.categories.map((category, idx) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.2, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-3 px-5 py-4 md:py-5 border-b md:border-b-0 md:border-r border-border bg-bg/50 flex items-center">
                <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                  {category.label}
                </h3>
              </div>

              <div className="md:col-span-9 px-5 py-4 md:py-5 flex flex-wrap items-center gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 border border-border bg-bg font-mono text-xs uppercase tracking-wider text-text-primary rounded-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Lainnya: satu baris kecil di bawah */}
          <div className="px-5 py-3.5 bg-bg/70 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
              {tools.otherLabel}:
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
              {tools.otherItems.join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
