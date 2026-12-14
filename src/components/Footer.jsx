import { useContent } from '../context/contentStore';
import { TDotMark } from './TDotLogo';

const Footer = () => {
  const { content } = useContent();
  const { footer } = content;

  return (
    <footer className="bg-bg py-8 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-text-secondary">
          <span>{footer.copyright}</span>
          <span className="text-border" aria-hidden="true">|</span>
          <a
            href="#admin"
            className="text-text-muted hover:text-text-primary transition-colors duration-fast"
          >
            Admin
          </a>
        </div>

        <div className="inline-flex items-center gap-2 text-text-primary">
          <TDotMark size={20} />
        </div>

        <div className="font-mono text-xs uppercase tracking-widest text-text-muted">
          {footer.location} // AR &amp; INTERACTIVE MULTIMEDIA
        </div>
      </div>
    </footer>
  );
};

export default Footer;
