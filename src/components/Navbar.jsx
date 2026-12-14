import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import TDotLogo from './TDotLogo';

const navLinks = [
  { num: '02', name: 'Proyek', href: '#proyek' },
  { num: '03', name: 'Kapabilitas', href: '#kapabilitas' },
  { num: '04', name: 'Tools', href: '#tools' },
  { num: '05', name: 'Tentang', href: '#tentang' },
  { num: '06', name: 'Kontak', href: '#kontak' },
];

const sectionIds = ['hero', ...navLinks.map((l) => l.href.replace('#', ''))];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    const options = {
      rootMargin: '-80px 0px -55% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(handleIntersect, options);
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = id === 'hero' ? 0 : el.offsetTop - 72;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-base border-b ${
          isScrolled
            ? 'bg-bg/95 backdrop-blur-sm border-border'
            : 'bg-bg/80 backdrop-blur-sm border-border/60'
        }`}
      >
        <nav
          aria-label="Navigasi Utama"
          className="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between"
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group focus-visible:outline-line-light"
            aria-label="Kembali ke beranda Tegar Wisnu Danuartha"
          >
            <TDotLogo size={24} />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-fast ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="text-text-muted mr-1.5">{link.num}</span>
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-px bg-line-light"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#kontak"
              onClick={(e) => handleNavClick(e, '#kontak')}
              className="inline-flex items-center px-4 py-2 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-text-primary hover:text-bg transition-colors duration-fast"
            >
              Diskusi AR ↗
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 border border-border bg-surface text-text-primary hover:border-line-light transition-colors duration-fast rounded-sm"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed inset-0 z-30 pt-[88px] px-4 pb-8 bg-bg border-t border-border flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <div className="divide-y divide-border border-y border-border">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`py-4 px-2 flex items-center justify-between font-mono text-sm uppercase tracking-widest transition-colors duration-fast ${
                      isActive ? 'text-text-primary bg-surface' : 'text-text-secondary'
                    }`}
                  >
                    <span>
                      <span className="text-text-muted mr-3">{link.num}</span>
                      {link.name}
                    </span>
                    <span className="text-text-muted">→</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-6 space-y-4">
              <a
                href="#kontak"
                onClick={(e) => handleNavClick(e, '#kontak')}
                className="block w-full py-3.5 text-center border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-text-primary hover:text-bg transition-colors duration-fast"
              >
                Punya Ide AR? Ayo Bahas →
              </a>
              <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted text-center">
                YOGYAKARTA, ID // T-DOT SYSTEM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
