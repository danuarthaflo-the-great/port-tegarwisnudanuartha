import { motion } from 'framer-motion';
import { useContent } from '../context/contentStore';
import { ViewfinderBrackets } from './ViewfinderBrackets';
import { TDotMark } from './TDotLogo';

const About = () => {
  const { content } = useContent();
  const { about } = content;

  return (
    <section
      id="tentang"
      className="relative py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {about.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {about.badge}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight">
              {about.heading}
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {about.location}
          </span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface">
          {/* Left Bio */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border"
          >
            <p className="font-sans text-lg sm:text-xl text-text-primary leading-relaxed font-medium">
              {about.bio}
            </p>

            <div className="mt-8 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs uppercase tracking-widest">
              <div>
                <span className="text-text-muted block mb-1">BASIS</span>
                <span className="text-text-primary">{about.location}</span>
              </div>
              <div>
                <span className="text-text-muted block mb-1">KOLABORASI</span>
                <span className="text-text-primary">UMKM · Museum · pameran · F&amp;B · Edukasi</span>
              </div>
            </div>
          </motion.div>

          {/* Right Monochrome Portrait Viewfinder */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.22, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 p-6 flex flex-col justify-between bg-bg/40"
          >
            <div className="group relative aspect-[4/5] w-full max-w-[280px] mx-auto border border-border bg-bg overflow-hidden">
              <ViewfinderBrackets size="sm" lockOnHover />
              <img
                src={about.image || '/profile.jpg'}
                alt={about.imageAlt || 'Foto Tegar Wisnu Danuartha'}
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-base"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted">
              <span className="inline-flex items-center gap-2">
                <TDotMark size={14} className="text-text-primary" />
                <span>T-DOT // ID</span>
              </span>
              <span>YOGYAKARTA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
