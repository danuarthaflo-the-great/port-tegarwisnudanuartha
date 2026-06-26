import React from 'react';
import { motion } from 'framer-motion';
import TechIcon from './TechIcons';
import { useContent } from '../context/ContentContext';

const skillCategories = [
  {
    title: 'Languages',
    icons: ['php', 'javascript', 'html5', 'css3', 'sql'],
  },
  {
    title: 'Frameworks',
    icons: ['laravel', 'react', 'vue', 'alpine', 'tailwind', 'bootstrap'],
  },
  {
    title: 'Database',
    icons: ['postgresql', 'mysql', 'redis'],
  },
  {
    title: 'Tools',
    icons: ['git', 'figma', 'vscode', 'postman', 'vite', 'docker'],
  },
  {
    title: 'Deploy',
    icons: ['vercel', 'railway', 'nginx', 'cpanel'],
  },
];

const Skills = () => {
  const { content } = useContent();

  return (
    <section 
      id="skills" 
      className="relative py-24 sm:py-[160px] bg-cream-deep overflow-hidden border-t border-border-warm"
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
            {content.skills.badge}
          </span>
          <h2 className="text-4xl md:text-[48px] font-sans font-extrabold text-ink leading-tight tracking-tight">
            {content.skills.heading}
          </h2>
        </motion.div>

        {/* Categories Stack */}
        <div className="space-y-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div 
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: catIdx * 0.04 }}
              className="space-y-4"
            >
              {/* Category Header */}
              <div className="text-left mb-4">
                <h3 className="text-xs font-mono font-bold text-ink-light uppercase tracking-widest">
                  {category.title}
                </h3>
              </div>

              {/* Tech Icons */}
              <div className="flex flex-wrap gap-x-8 gap-y-6">
                {category.icons.map((iconKey) => (
                  <TechIcon 
                    key={iconKey}
                    iconKey={iconKey}
                    className="w-20"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
