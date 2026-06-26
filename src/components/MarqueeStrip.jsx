import React from 'react';
import { useContent } from '../context/ContentContext';

const MarqueeStrip = () => {
  const { content } = useContent();
  
  const techList = content.marquee.items
    ? content.marquee.items.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  // Combine tech items with elegant middle dividers
  const marqueeText = techList.join('  ·  ') + (techList.length > 0 ? '  ·  ' : '');

  if (techList.length === 0) return null;

  return (
    <div className="group w-full bg-warm-dark h-14 overflow-hidden relative flex items-center z-20 border-y border-white/[0.05]">

      {/* Left/Right Fade Masks */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#1A1A2E] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#1A1A2E] to-transparent z-10 pointer-events-none" />

      {/* Ticker Container (Infinite loop) */}
      <div className="relative w-full flex overflow-hidden py-1">

        {/* 4x repeat for seamless horizontal scrolling — pauses on hover */}
        <div className="animate-marquee whitespace-nowrap flex select-none group-hover:[animation-play-state:paused]">
          {[...Array(4)].map((_, idx) => (
            <span
              key={idx}
              className="text-orange/80 font-mono text-[13px] tracking-[0.1em] pr-4 uppercase"
            >
              {marqueeText}
            </span>
          ))}
        </div>

      </div>

    </div>
  );
};

export default MarqueeStrip;
