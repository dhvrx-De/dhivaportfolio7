import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.62, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <Reveal className={`relative z-10 mb-12 md:mb-14 ${className}`}>
      <h2 className="text-[clamp(2rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] text-[#171614]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4F4B45] max-w-[58ch]">
          {subtitle}
        </p>
      )}
      <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-[2.5px] w-10 bg-[#B85035]" />
        <span className="h-[2.5px] w-3 bg-[#B87A1E]" />
      </div>
    </Reveal>
  );
}
