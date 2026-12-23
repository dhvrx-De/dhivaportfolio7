import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden py-16 md:py-20 bg-[#121417] text-[#FBF8F3]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D8CFC2 1px, transparent 1px), linear-gradient(to bottom, #D8CFC2 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #B85035 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#FBF8F3]">
                Resume
              </h2>
              <p className="mt-1.5 text-[15px] text-[#C5BCB0]">
                Download a copy of my current resume (PDF).
              </p>
            </div>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeDownloadName}
              className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-4 text-[13.5px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
