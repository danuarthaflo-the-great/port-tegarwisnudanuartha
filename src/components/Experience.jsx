import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';

const Experience = () => {
  const { content } = useContent();

  return (
    <section 
      id="experience" 
      className="relative py-24 sm:py-[160px] bg-warm-dark overflow-hidden border-t border-white/[0.05]"
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-left mb-[64px]"
        >
          <span className="text-[12px] font-sans font-bold uppercase tracking-[0.08em] text-orange block mb-3">
            {content.experience.badge}
          </span>
          <h2 className="text-4xl md:text-[48px] font-sans font-extrabold text-white leading-tight tracking-tight">
            {content.experience.heading}
          </h2>
        </motion.div>
 
        {/* Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Vertical left line */}
          <div className="absolute left-[4px] top-2 bottom-2 w-[2px] bg-orange/20" />
 
          {/* Timeline Nodes & Cards */}
          <div className="space-y-12">
            {content.experience.list.map((exp, idx) => (
              <div key={exp.id} className="relative text-left">
                
                {/* Node dot */}
                <div className="absolute left-[-32px] md:left-[-40px] top-6 z-20">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15, delay: idx * 0.1 }}
                    className="w-2.5 h-2.5 rounded-full bg-orange shadow-[0_0_12px_rgba(255,165,0,0.6)]"
                  />
                </div>

                {/* Card */}
                <motion.div 
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: idx * 0.15 }}
                  className="w-full max-w-[800px]"
                >
                  <div className="p-7 rounded-2xl bg-white/[0.05] border border-white/[0.08] backdrop-blur-sm transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.08]">
                    
                    {/* Header info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <span className="text-xs font-mono text-orange font-bold uppercase tracking-wider">
                          {exp.year}
                        </span>
                        <h3 className="text-lg font-sans font-extrabold text-white mt-1 tracking-tight">
                          {exp.role}
                        </h3>
                      </div>
                      <div className="text-xs font-sans font-bold text-white/60 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-md self-start sm:self-auto uppercase tracking-wide">
                        {exp.company}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm font-sans text-white/70 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Highlight tags */}
                    <div className="flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                      {exp.highlights.map((h, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 text-[9px] font-mono bg-white/[0.04] text-white/60 rounded-sm"
                        >
                          # {h}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
