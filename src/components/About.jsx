import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { Sparkles, MapPin, Globe, Briefcase, Radio } from 'lucide-react';

const getBadgeIconConfig = (text) => {
  const lowercaseText = text.toLowerCase();
  
  if (lowercaseText.includes('id') || lowercaseText.includes('indonesia') || lowercaseText.includes('based') || lowercaseText.includes('yogyakarta') || lowercaseText.includes('location') || lowercaseText.includes('live')) {
    return {
      Icon: MapPin,
      wrapperClass: "text-red-bold bg-red-light/50",
      borderColor: "border-red-bold/20",
      motionProps: {
        animate: { y: [0, -3, 0] },
        transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
      }
    };
  }
  
  if (lowercaseText.includes('remote') || lowercaseText.includes('globe') || lowercaseText.includes('world') || lowercaseText.includes('online') || lowercaseText.includes('anywhere') || lowercaseText.includes('wifi')) {
    return {
      Icon: Globe,
      wrapperClass: "text-orange bg-orange-light",
      borderColor: "border-orange/20",
      motionProps: {
        animate: { rotate: 360 },
        transition: { repeat: Infinity, duration: 8, ease: "linear" }
      }
    };
  }
  
  if (lowercaseText.includes('freelance') || lowercaseText.includes('contract') || lowercaseText.includes('work') || lowercaseText.includes('job') || lowercaseText.includes('project')) {
    return {
      Icon: Briefcase,
      wrapperClass: "text-ink bg-ink-light/10",
      borderColor: "border-ink/15",
      motionProps: {
        animate: { rotate: [-5, 5, -5] },
        transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
      }
    };
  }
  
  // Default fallback
  return {
    Icon: Sparkles,
    wrapperClass: "text-orange bg-orange-light",
    borderColor: "border-orange/20",
    motionProps: {
      animate: { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] },
      transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
    }
  };
};

const About = () => {
  const { content } = useContent();

  return (
    <section 
      id="about" 
      className="relative py-24 sm:py-[160px] bg-cream-deep overflow-hidden border-t border-border-warm"
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        
        {/* Content Layout Grid (7-col left, 5-col right, gap-20) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column (7-col) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-8"
          >
            <div className="space-y-3">
              <span className="text-[12px] font-sans font-bold uppercase tracking-[0.08em] text-orange block">
                {content.about.badge}
              </span>
              <h2 className="text-4xl md:text-[48px] font-sans font-bold text-ink leading-[1.1] tracking-tight">
                {content.about.heading}
              </h2>
            </div>

            <div className="space-y-6 text-base md:text-[18px] font-sans text-ink-mid leading-relaxed">
              <p>
                {content.about.paragraph1}
              </p>
              <p>
                {content.about.paragraph2}
              </p>
            </div>

            {/* CTA CV Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-full border border-border-warm bg-white text-ink font-sans font-bold hover:border-orange hover:text-orange transition-all duration-300 shadow-xs"
            >
              {content.about.downloadCvText} →
            </motion.a>
          </motion.div>

          {/* Right Column (5-col) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-5 flex justify-center relative py-10"
          >
            
            {/* Main Visual Box Wrapper (aspect 4:5, overflow-visible) */}
            <div className="relative w-full max-w-[340px] aspect-[4/5] overflow-visible">
              
              {/* Card Container (clipping image corners cleanly with overflow-hidden) */}
              <div className="absolute inset-0 rounded-3xl bg-white border border-border-warm shadow-md group/profile overflow-hidden z-10">
                <img 
                  src="/profile.jpg" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/profile:scale-[1.03]" 
                  alt={content.about.cardTitle}
                />
              </div>
              
              {/* Floating badge top-left: Available (placed OUTSIDE the card container, so it never clips) */}
              <motion.div
                initial={{ y: -8, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute top-6 -left-4 sm:-left-6 px-5 py-2.5 rounded-full bg-white shadow-sm flex items-center space-x-3 border border-orange/20 z-20 cursor-default select-none animate-float"
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-light text-orange shrink-0">
                  <motion.div
                    animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.8, 1, 0.8] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  >
                    <Radio size={13} strokeWidth={2.5} />
                  </motion.div>
                </div>
                <span className="text-[13px] font-sans font-bold text-ink">
                  {content.about.cardStatus === 'ONLINE' ? 'Available' : content.about.cardStatus}
                </span>
              </motion.div>

              {/* Floating badges: 3 separate staggered pill cards with animated icons */}
              {(() => {
                const infoItems = (content.about.cardInfoList || "Open to Remote, Based in ID, Freelance / Contract")
                  .split(",")
                  .map(item => item.trim())
                  .filter(Boolean);

                const badgeConfigs = [
                  {
                    className: "absolute bottom-24 -right-3 sm:-right-6 px-5 py-2.5 rounded-full bg-white shadow-sm flex items-center space-x-3 z-20 cursor-default select-none animate-float",
                    delay: 0.3
                  },
                  {
                    className: "absolute bottom-12 -right-6 sm:-right-10 px-5 py-2.5 rounded-full bg-white shadow-sm flex items-center space-x-3 z-20 cursor-default select-none animate-float",
                    delay: 0.55
                  },
                  {
                    className: "absolute bottom-0 right-4 sm:right-8 translate-y-1/2 px-5 py-2.5 rounded-full bg-white shadow-sm flex items-center space-x-3 z-20 cursor-default select-none animate-float",
                    delay: 0.8
                  }
                ];

                return infoItems.map((item, idx) => {
                  const config = badgeConfigs[idx] || badgeConfigs[badgeConfigs.length - 1];
                  const iconConfig = getBadgeIconConfig(item);
                  const IconComponent = iconConfig.Icon;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ y: 8, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: config.delay }}
                      className={`${config.className} border ${iconConfig.borderColor}`}
                      style={{ animationDelay: `${config.delay + 0.5}s` }}
                    >
                      {/* Styled background wrapper for the Lucide Icon */}
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${iconConfig.wrapperClass}`}>
                        <motion.div {...iconConfig.motionProps}>
                          <IconComponent size={12} strokeWidth={2.5} />
                        </motion.div>
                      </div>
                      <span className="text-[12px] font-sans font-bold text-ink whitespace-nowrap">
                        {item}
                      </span>
                    </motion.div>
                  );
                });
              })()}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
