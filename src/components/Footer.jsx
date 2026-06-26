import React from 'react';
import { useContent } from '../context/ContentContext';

const Footer = () => {
  const { content } = useContent();

  return (
    <footer className="bg-cream border-t border-border-warm py-10 overflow-hidden relative z-10">
      <div className="max-w-[1100px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">

        {/* Left Column */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-sm font-sans text-ink-light text-center sm:text-left select-none">
          <span>{content.footer.copyright}</span>
          <span className="hidden sm:inline text-ink-light/20">|</span>
          <a
            href="#admin"
            className="hover:text-orange hover:underline transition-colors font-medium cursor-pointer"
          >
            Admin Panel
          </a>
        </div>

        {/* Center Column: Logo */}
        <div className="flex items-center justify-center">
          <img
            src="/logo.png"
            style={{ height: '28px' }}
            className="w-auto opacity-60 object-contain select-none"
            alt="Tegar Logo"
          />
        </div>

        {/* Right Column */}
        <div className="text-sm font-sans text-ink-light text-center sm:text-right select-none">
          {content.footer.tagline}
        </div>

      </div>
    </footer>
  );
};

export default Footer;
