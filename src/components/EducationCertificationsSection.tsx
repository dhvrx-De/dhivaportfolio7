import { Award, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_CERTIFICATION,
} from '../data/portfolioData';
import { Reveal, SectionHeading } from './Reveal';

export function EducationCertificationsSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-26 surface-warm-band border-t border-[#E4DCD0]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="Education & Certifications" />

        {/* Undergraduate Degree */}
        <Reveal>
          <div className="pb-10 border-b border-[#DDD3C5] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#FFFFFF] border border-[#E4DCD0] text-[#171614]">
                <GraduationCap className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#171614]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-[15px] text-[#4F4B45]">{EDUCATION.institution}</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 text-[14px] font-semibold md:text-right pl-15 md:pl-0">
              <span className="text-[#736D63] font-medium">{EDUCATION.status}</span>
              <span className="text-[#CEC4B5]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#B85035]">CGPA {EDUCATION.cgpa}</span>
            </div>
          </div>
        </Reveal>

        {/* Prominently Featured IIT Indore Program */}
        <Reveal delay={0.08} className="mt-10">
          <article
            className="relative overflow-hidden rounded-[12px] border border-[#E8C8BD] border-l-4 border-l-[#B85035] p-7 sm:p-10 shadow-[0_18px_40px_-28px_rgba(184,80,53,0.3)]"
            style={{
              background: 'linear-gradient(135deg, #FBF0EC 0%, #FAF4E6 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-analytical-grid opacity-45"
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="max-w-[68ch]">
                <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#B85035] uppercase tracking-[0.08em]">
                  <Award className="w-4 h-4 stroke-[2]" />
                  <span>{FEATURED_CERTIFICATION.institution}</span>
                </div>
                <h3 className="mt-3 text-[25px] sm:text-[29px] font-bold tracking-[-0.025em] text-[#171614] leading-[1.15]">
                  {FEATURED_CERTIFICATION.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[#453B34]">
                  {FEATURED_CERTIFICATION.description}
                </p>
              </div>

              <span className="shrink-0 text-[14px] font-bold text-[#9A3E27] md:pt-1">
                {FEATURED_CERTIFICATION.period}
              </span>
            </div>
          </article>
        </Reveal>

        {/* Additional Verified Certifications */}
        <div className="mt-12">
          <Reveal>
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#736D63] mb-6">
              Additional Certifications
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#DDD3C5]">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={`${cert.title}-${cert.issuer}`} delay={0.04 * idx}>
                <div className="py-5 border-b border-[#DDD3C5] flex items-baseline justify-between gap-4 transition-colors hover:bg-[#FFFFFF]/55 px-2 -mx-2 rounded-[4px]">
                  <div>
                    <h4 className="text-[15.5px] font-semibold text-[#171614]">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-[14px] text-[#4F4B45]">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 text-[13px] font-medium text-[#736D63]">
                    {cert.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
