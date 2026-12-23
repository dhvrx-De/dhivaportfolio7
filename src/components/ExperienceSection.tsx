import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { Reveal, SectionHeading } from './Reveal';

const MARKER_MAP: Record<ExperienceItem['accent'], { dot: string; date: string }> = {
  terracotta: { dot: 'bg-[#B85035] ring-[#FBF0EC]', date: 'text-[#B85035]' },
  amber: { dot: 'bg-[#B87A1E] ring-[#FAF3E3]', date: 'text-[#9B6514]' },
  graphite: { dot: 'bg-[#4F4B45] ring-[#EFECE6]', date: 'text-[#4F4B45]' },
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-20 md:py-26 bg-[#FFFFFF] border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="timeline" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="Experience" />

        {/* Vertical Chronological Timeline */}
        <div className="relative pl-7 sm:pl-10">
          {/* Fine vertical rail */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-px bg-[#DFD6C8]"
          />

          <div className="space-y-10 md:space-y-12">
            {EXPERIENCES.map((item, idx) => {
              const marker = MARKER_MAP[item.accent];
              return (
                <Reveal key={`${item.organization}-${item.role}`} delay={0.06 * idx}>
                  <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 pb-10 border-b border-[#EFEAE0] last:border-b-0 last:pb-0">
                    {/* Timeline Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-10 top-1.5 h-3.5 w-3.5 rounded-full ring-4 ${marker.dot}`}
                    />

                    {/* Duration */}
                    <div className="lg:col-span-3">
                      <p className={`text-[14px] font-semibold ${marker.date}`}>
                        {item.period}
                      </p>
                      {item.meta && (
                        <p className="mt-1 text-[13px] text-[#736D63] font-medium">
                          {item.meta}
                        </p>
                      )}
                    </div>

                    {/* Organization & Role */}
                    <div className="lg:col-span-4">
                      <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#171614] leading-[1.2]">
                        {item.organization}
                      </h3>
                      <p className="mt-1 text-[15.5px] font-semibold text-[#4F4B45]">
                        {item.role}
                      </p>
                    </div>

                    {/* Verified Details */}
                    <div className="lg:col-span-5">
                      {item.responsibilities.length > 0 ? (
                        <ul className="space-y-2.5">
                          {item.responsibilities.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-[15px] leading-[1.68] text-[#262320]"
                            >
                              <span
                                className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#B85035] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        item.note && (
                          <p className="text-[14.5px] leading-[1.68] text-[#736D63] italic">
                            {item.note}
                          </p>
                        )
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
