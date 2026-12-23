import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { SMOOTH_EASE } from './Reveal';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-8px)] pt-[104px] pb-16 md:pt-[118px] md:pb-24 flex items-center bg-[#FBF8F3] overflow-hidden"
    >
      {/* Subtle analytical grid & warm flowing data contours */}
      <DataBackdrop variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Layered Warm Architectural Portrait Frame — untouched photo, zero labels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: SMOOTH_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none group">
              {/* Subtle warm offset back-plate for tactile editorial depth */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-full h-full rounded-[14px] border border-[#B85035]/35 bg-[#F4EFE6]/70 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
              />

              {/* Primary obsidian portrait frame seamlessly matching the photo's dark edge */}
              <div className="relative overflow-hidden rounded-[14px] bg-[#101318] shadow-[0_28px_64px_-28px_rgba(23,22,20,0.42)]">
                <div className="aspect-[1/1.05] w-full flex items-center justify-center p-2.5 sm:p-3.5 overflow-hidden">
                  <img
                    src={PROFILE.portraitSrc}
                    alt="Dhivagar D"
                    className="w-full h-full object-contain select-none transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Strong Visual Hierarchy & Intentional Warm Accent */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: SMOOTH_EASE }}
              className="text-[clamp(2.9rem,6.4vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#171614]"
            >
              {PROFILE.displayName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: SMOOTH_EASE }}
              className="mt-4 text-[16.5px] sm:text-[18.5px] font-semibold tracking-[-0.01em] text-[#B85035]"
            >
              {PROFILE.role}
            </motion.p>

            {/* Restrained terracotta + amber hairline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.22, ease: SMOOTH_EASE }}
              className="mt-6 flex items-center gap-2 origin-left"
              aria-hidden="true"
            >
              <span className="h-[2.5px] w-14 bg-[#B85035]" />
              <span className="h-[2.5px] w-5 bg-[#B87A1E]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: SMOOTH_EASE }}
              className="mt-6 text-[clamp(1.55rem,2.9vw,2.3rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-[#171614]"
            >
              {PROFILE.tagline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: SMOOTH_EASE }}
              className="mt-4 text-[16px] leading-[1.72] text-[#4F4B45] max-w-[54ch]"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: SMOOTH_EASE }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 stroke-[2.2]" />
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeDownloadName}
                className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold"
              >
                <Download className="w-4 h-4 stroke-[2]" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Profile Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.54, ease: SMOOTH_EASE }}
              className="mt-10 pt-6 border-t border-[#E4DCD0] flex flex-wrap items-center gap-x-7 gap-y-3 text-[13.5px] font-medium text-[#4F4B45]"
            >
              <a
                href={PROFILE.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clean-link"
              >
                <Github className="w-4 h-4 stroke-[1.8]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clean-link"
              >
                <Linkedin className="w-4 h-4 stroke-[1.8]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a href={`mailto:${PROFILE.email}`} className="clean-link">
                <Mail className="w-4 h-4 stroke-[1.8]" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
