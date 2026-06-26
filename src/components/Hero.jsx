import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';

const CountUp = ({ value, duration = 1.2 }) => {
  const numericVal = parseInt(value, 10);
  if (isNaN(numericVal)) return <span>{value}</span>;
  const suffix = value.replace(numericVal.toString(), '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = numericVal;
    if (start === end) {
      setCount(end);
      return;
    }

    const totalMs = duration * 1000;
    const stepTime = Math.max(Math.floor(totalMs / end), 16); // cap at ~60fps

    const timer = setInterval(() => {
      start += 1;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [numericVal, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const Hero = () => {
  const { content } = useContent();

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden bg-cream select-none"
    >
      {/* ── Dot grid ── */}
      <div className="absolute inset-0 bg-dot-grid pointer-events-none" />

      {/* ── Giant decorative T ── */}
      <motion.div
        animate={{ scale: [1, 1.02, 1] }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="giant-t absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[320px] text-orange/[0.04] z-0"
      >
        T
      </motion.div>

      {/* ── Blob top-right: orange breathing ── */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,165,0,0.10)_0%,transparent_70%)] pointer-events-none"
      />

      {/* ── Blob bottom-left: red breathing ── */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(184,0,0,0.06)_0%,transparent_70%)] pointer-events-none"
      />

      {/* ═══════ Hero Content ═══════ */}
      <div className="max-w-[840px] w-full mx-auto px-6 text-left z-10 relative">

        {/* ── Badge pill ── */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 18,
            delay: 0,
          }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-light border border-orange/10 text-orange text-[13px] font-medium uppercase tracking-wider mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange animate-warm-pulse" />
          <span>{content.hero.badge}</span>
        </motion.div>

        {/* ── Heading — three lines ── */}
        <div className="flex flex-col mb-6">
          {/* Line 1 */}
          <motion.div
            initial={{ x: -28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[32px] sm:text-[40px] font-bold text-ink-mid tracking-tight leading-tight"
          >
            {content.hero.greeting}
          </motion.div>

          {/* Line 2 */}
          <motion.h1
            initial={{ x: -28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-[88px] font-extrabold text-ink leading-[0.95] tracking-tightest py-1"
          >
            {content.hero.role1}
          </motion.h1>

          {/* Line 3 — orange→red gradient */}
          <motion.h1
            initial={{ x: -28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-6xl sm:text-7xl md:text-[88px] font-extrabold leading-[0.95] tracking-tightest py-1"
          >
            <span className="text-orange-gradient">
              {content.hero.role2}
            </span>
          </motion.h1>
        </div>

        {/* ── Subtext ── */}
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-lg sm:text-[18px] font-sans text-ink-mid max-w-[520px] mb-10 leading-relaxed"
        >
          {content.hero.subtitle}
        </motion.p>

        {/* ── CTA Row ── */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-12"
        >
          {/* Primary */}
          <a
            href="#projects"
            onClick={scrollTo('projects')}
            className="px-8 py-3.5 w-full sm:w-auto rounded-full bg-orange text-white font-sans font-bold text-center hover:bg-orange-hover hover:scale-[1.02] transition-all duration-300 shadow-sm"
          >
            {content.hero.ctaPrimary} →
          </a>

          {/* Secondary */}
          <a
            href="#contact"
            onClick={scrollTo('contact')}
            className="px-8 py-3.5 w-full sm:w-auto rounded-full border border-border-warm bg-cream text-ink font-sans font-bold text-center hover:border-orange hover:text-orange hover:scale-[1.02] transition-all duration-300"
          >
            {content.hero.ctaSecondary} ↗
          </a>
        </motion.div>

        {/* ── Stats Grid (Cards Redesign) ── */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-[540px] w-full mt-14 mb-20 relative">
          {content.hero.stats.map((stat, idx) => (
            <motion.div
              key={stat.id || idx}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ 
                y: -4, 
                borderColor: 'rgba(255, 165, 0, 0.25)', 
                boxShadow: '0 4px 12px rgba(255, 165, 0, 0.04)' 
              }}
              className="bg-white border border-border-warm rounded-2xl p-3 sm:p-5 flex flex-col items-start transition-all duration-300 shadow-xs cursor-default"
            >
              <span className="text-xl sm:text-3xl font-extrabold text-orange tracking-tight leading-none mb-1 sm:mb-2 select-none">
                <CountUp value={stat.value} />
              </span>
              <span className="text-[8px] sm:text-[10px] font-mono text-ink-light uppercase tracking-wider font-semibold text-left">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
      >
        <div className="w-5 h-8 rounded-full border-2 border-border-warm flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 rounded-full bg-orange"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
