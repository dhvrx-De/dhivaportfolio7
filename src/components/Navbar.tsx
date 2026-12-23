import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { SMOOTH_EASE } from './Reveal';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E4DCD0]'
          : 'bg-[#FBF8F3]/75 border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-[1280px] px-6 md:px-10 h-[72px] flex items-center justify-between gap-6"
      >
        <a
          href="#home"
          className="font-display text-[15px] font-bold tracking-[0.08em] text-[#171614] whitespace-nowrap inline-flex items-center gap-1.5 hover:text-[#B85035] transition-colors"
        >
          <span>{PROFILE.displayName}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B85035]" aria-hidden="true" />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                  isActive ? 'text-[#B85035]' : 'text-[#4F4B45] hover:text-[#171614]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#B85035]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePdfPath}
            download={PROFILE.resumeDownloadName}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[6px] bg-[#171614] px-4 py-2 text-[13px] font-medium text-[#FBF8F3] transition-colors hover:bg-[#B85035]"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#CEC4B5] text-[#171614] hover:border-[#B85035] transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            className="lg:hidden overflow-hidden bg-[#FBF8F3] border-t border-[#E4DCD0]"
          >
            <div className="px-6 py-6 flex flex-col max-w-[1280px] mx-auto">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3.5 border-b border-[#E4DCD0] text-[17px] font-medium transition-colors ${
                      isActive ? 'text-[#B85035]' : 'text-[#171614]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-5">
                <a
                  href={PROFILE.resumePdfPath}
                  download={PROFILE.resumeDownloadName}
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-medium"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
