import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Leaf, Layout, Home, Globe } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const GithubIcon = ({ size = 18, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsList = [
  {
    id: 1,
    title: 'AgroTrack',
    description: 'Sistem manajemen pertanian modern berbasis web terintegrasi yang melacak kesehatan tanaman, persediaan pupuk, hingga prediksi panen secara real-time.',
    stack: ['Laravel', 'PostgreSQL', 'Alpine.js', 'Tailwind'],
    icon: <Leaf className="text-orange transition-transform duration-500 group-hover:rotate-12" size={32} />,
    github: 'https://github.com/tegarwisnu',
    demo: 'https://github.com/tegarwisnu',
    featured: true,
    graphic: (
      <div className="absolute inset-0 bg-surface flex flex-col justify-center items-center p-8 border-b lg:border-b-0 lg:border-l border-border-warm overflow-hidden min-h-[250px] transition-colors duration-500 group-hover:bg-orange-light/40">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        <div className="w-56 h-36 bg-white border border-border-warm shadow-xs rounded-xl p-4 flex flex-col justify-between relative z-10 transition-all duration-500 group-hover:border-orange/30 group-hover:shadow-sm">
          <div className="flex items-center justify-between border-b border-border-warm pb-2">
            <span className="w-16 h-2.5 bg-surface rounded-full" />
            <div className="w-2 h-2 rounded-full bg-orange animate-warm-pulse" />
          </div>
          <div className="flex items-end justify-between gap-2 h-16 pt-3">
            {[20, 60, 40, 80, 50, 95].map((val, i) => (
              <div key={i} className="w-full bg-surface rounded-t-sm flex items-end h-full">
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: `${val}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  className="w-full bg-orange/80 rounded-t-sm transition-all duration-500 group-hover:bg-orange"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: 'DesignKit UI',
    description: 'Sebuah personal component library modern dan modular berbasis React & Tailwind CSS untuk mempercepat proses prototyping dengan standar visual tinggi.',
    stack: ['React', 'Tailwind CSS', 'Storybook'],
    icon: <Layout className="text-orange transition-transform duration-500 group-hover:rotate-6" size={24} />,
    github: 'https://github.com/tegarwisnu',
    demo: 'https://github.com/tegarwisnu',
    featured: false,
    graphic: (
      <div className="relative w-full h-48 bg-surface border-b border-border-warm flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-orange-light/40">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        <div className="w-48 h-28 bg-white border border-border-warm shadow-xs rounded-xl p-3 flex flex-col justify-between transition-all duration-500 group-hover:border-orange/30 group-hover:shadow-sm">
          <div className="flex space-x-1">
            <span className="w-8 h-2 bg-surface rounded-full" />
            <span className="w-4 h-2 bg-surface/60 rounded-full" />
          </div>
          <div className="flex justify-between items-center">
            <div className="w-14 h-4 rounded bg-orange-light border border-orange/20 flex items-center px-1 overflow-hidden">
              <div className="w-3 h-2 rounded bg-orange transition-transform duration-500 group-hover:translate-x-8" />
            </div>
            <div className="w-8 h-4 rounded-full bg-surface" />
          </div>
          <div className="h-6 rounded bg-surface border border-border-warm" />
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'KosManager',
    description: 'Aplikasi manajemen kos digital berbasis web untuk mempermudah pelacakan pembayaran, pemeliharaan gedung, dan kontrak sewa pelanggan.',
    stack: ['Laravel', 'MySQL', 'Bootstrap'],
    icon: <Home className="text-red-bold transition-transform duration-500 group-hover:translate-y-[-2px]" size={24} />,
    github: 'https://github.com/tegarwisnu',
    demo: 'https://github.com/tegarwisnu',
    featured: false,
    graphic: (
      <div className="relative w-full h-48 bg-surface border-b border-border-warm flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-orange-light/40">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        <div className="w-48 h-28 bg-white border border-border-warm shadow-xs rounded-xl p-3.5 flex justify-between gap-2.5 transition-all duration-500 group-hover:border-orange/30 group-hover:shadow-sm">
          <div className="w-2/5 border border-dashed border-border-warm rounded-lg flex items-center justify-center text-[8px] font-mono text-ink-light">LOBBY</div>
          <div className="w-3/5 flex flex-col gap-1.5">
            <div className="h-1/2 border border-dashed border-border-warm rounded-lg flex items-center justify-center text-[8px] font-mono text-ink-light">ROOM_A</div>
            <div className="h-1/2 border border-dashed border-border-warm rounded-lg flex items-center justify-center text-[8px] font-mono text-ink-light">ROOM_B</div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: 'PortalDesa',
    description: 'Platform website modern dan informatif untuk desa wisata guna mendigitalisasi layanan administrasi publik, pariwisata, dan info produk lokal.',
    stack: ['Laravel', 'PostgreSQL', 'Vue.js'],
    icon: <Globe className="text-orange transition-transform duration-700 group-hover:rotate-45" size={24} />,
    github: 'https://github.com/tegarwisnu',
    demo: 'https://github.com/tegarwisnu',
    featured: false,
    graphic: (
      <div className="relative w-full h-48 bg-surface border-b border-border-warm flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-orange-light/40">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.03] pointer-events-none" />
        <div className="w-48 h-28 bg-white border border-border-warm shadow-xs rounded-xl p-3 flex flex-col justify-between transition-all duration-500 group-hover:border-orange/30 group-hover:shadow-sm">
          <div className="w-full h-4 bg-surface rounded flex items-center px-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-border-warm mr-1" />
            <div className="w-1.5 h-1.5 rounded-full bg-border-warm" />
          </div>
          <div className="flex gap-1.5 pt-2">
            <div className="w-1/3 h-14 bg-surface rounded border border-border-warm" />
            <div className="w-2/3 h-14 bg-surface rounded border border-border-warm" />
          </div>
        </div>
      </div>
    )
  }
];

const Projects = () => {
  const { content } = useContent();

  // Merge CMS text with static icons and graphic components
  const mergedProjects = content.projects.list.map((cmsProject, idx) => {
    const staticProj = projectsList.find((p) => p.id === cmsProject.id) || projectsList[idx % projectsList.length];
    return {
      ...cmsProject,
      icon: staticProj ? staticProj.icon : null,
      graphic: staticProj ? staticProj.graphic : null,
    };
  });

  return (
    <section 
      id="projects" 
      className="relative py-24 sm:py-[160px] bg-cream overflow-hidden border-t border-border-warm"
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
          <span className="text-[12px] font-sans font-bold uppercase tracking-[0.08em] text-red-bold block mb-3">
            {content.projects.badge}
          </span>
          <h2 className="text-4xl md:text-[48px] font-sans font-bold text-ink leading-tight tracking-tight mb-3">
            {content.projects.heading}
          </h2>
          <p className="text-base sm:text-lg font-sans text-ink-mid max-w-md">
            {content.projects.subheading}
          </p>
        </motion.div>

        {/* Featured Project (Horizontal full width card) */}
        {mergedProjects.filter(p => p.featured).map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-border-warm rounded-3xl shadow-sm overflow-hidden hover:shadow-warm hover:border-orange transition-all duration-300">
              
              {/* Left Side (text content) */}
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between text-left">
                <div>
                  <div className="inline-block px-3 py-1 bg-orange-light text-orange text-[10px] font-mono font-bold uppercase tracking-wider rounded-md mb-6">
                    FEATURED PROJECT
                  </div>
                  <div className="flex items-center space-x-3 mb-4">
                    {project.icon}
                    <h3 className="text-2xl sm:text-3xl font-sans font-bold text-ink tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base font-sans text-ink-mid leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono bg-surface text-ink-mid rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-6 border-t border-border-warm pt-6 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-sm font-sans font-bold text-orange hover:underline group/link"
                  >
                    <GithubIcon size={18} />
                    <span>GitHub →</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-sm font-sans font-bold text-orange hover:underline group/link"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo ↗</span>
                  </a>
                </div>
              </div>

              {/* Right Side Mockup */}
              <div className="lg:col-span-6 relative h-64 lg:h-auto min-h-[300px]">
                {project.graphic}
              </div>

            </div>
          </motion.div>
        ))}

        {/* Regular Projects 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mergedProjects.filter(p => !p.featured).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-white border border-border-warm shadow-xs hover:shadow-md hover:border-orange overflow-hidden flex flex-col justify-between transition-all duration-300 text-left"
            >
              <div>
                {/* Visual Mockup */}
                {project.graphic}

                {/* Details */}
                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div className="flex items-center space-x-2.5 mb-3">
                    {project.icon}
                    <h3 className="text-xl font-sans font-bold text-ink tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm font-sans text-ink-mid leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-mono bg-surface text-ink-mid rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-6 border-t border-border-warm p-6 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 text-xs font-sans font-bold text-orange hover:underline group/link"
                >
                  <GithubIcon size={16} />
                  <span>GitHub →</span>
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 text-xs font-sans font-bold text-orange hover:underline group/link"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo ↗</span>
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
