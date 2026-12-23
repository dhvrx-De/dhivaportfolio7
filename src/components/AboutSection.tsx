import { PROFILE } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { Reveal, SectionHeading } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-26 surface-warm-band border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="about" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-7">
            <p className="text-[18px] sm:text-[20px] leading-[1.72] text-[#262320] max-w-[56ch] font-normal">
              {PROFILE.aboutIntro}
            </p>
          </Reveal>

          {/* Verified Profile Ledger */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <dl className="divide-y divide-[#DDD3C5] border-y border-[#DDD3C5] bg-[#FFFFFF]/65 px-5 sm:px-6 rounded-[8px]">
              {PROFILE.details.map((item) => (
                <div
                  key={item.label}
                  className="py-4 grid grid-cols-12 gap-3 items-baseline text-[14.5px]"
                >
                  <dt className="col-span-5 text-[#736D63] font-medium">{item.label}</dt>
                  <dd className="col-span-7 text-[#171614] font-semibold text-right sm:text-left">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
