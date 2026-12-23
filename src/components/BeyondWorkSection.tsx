import { BEYOND_WORK, BeyondWorkItem } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { Reveal, SectionHeading } from './Reveal';

const ACCENT_STYLES: Record<
  BeyondWorkItem['accent'],
  { bar: string; numeral: string; subtitle: string }
> = {
  terracotta: {
    bar: 'bg-[#B85035]',
    numeral: 'text-[#B85035]/18',
    subtitle: 'text-[#B85035]',
  },
  amber: {
    bar: 'bg-[#B87A1E]',
    numeral: 'text-[#B87A1E]/22',
    subtitle: 'text-[#9B6514]',
  },
  sage: {
    bar: 'bg-[#4E6E58]',
    numeral: 'text-[#4E6E58]/20',
    subtitle: 'text-[#4E6E58]',
  },
};

export function BeyondWorkSection() {
  return (
    <section
      id="beyond-work"
      className="relative py-20 md:py-26 bg-[#FBF8F3] border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="editorial" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="Beyond Work" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
          {BEYOND_WORK.map((item, idx) => {
            const style = ACCENT_STYLES[item.accent];
            return (
              <Reveal key={item.title} delay={0.07 * idx}>
                <article className="relative h-full flex flex-col pt-2">
                  <div className={`h-[3px] w-14 ${style.bar} mb-5`} />
                  <span
                    aria-hidden="true"
                    className={`font-display text-[56px] font-extrabold leading-none tracking-[-0.04em] select-none mb-3 ${style.numeral}`}
                  >
                    {item.index}
                  </span>
                  <h3 className="text-[21px] font-bold tracking-[0.04em] uppercase text-[#171614]">
                    {item.title}
                  </h3>
                  <p className={`mt-1.5 text-[14px] font-semibold ${style.subtitle}`}>
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.72] text-[#4F4B45]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
