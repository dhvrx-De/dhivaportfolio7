import { BarChart3, BrainCircuit, Code2, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { Reveal, SectionHeading } from './Reveal';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  analytics: BarChart3,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
};

const ACCENT_MAP: Record<SkillCategory['accent'], { num: string; iconBg: string; dot: string }> = {
  terracotta: {
    num: 'text-[#B85035]',
    iconBg: 'bg-[#FBF0EC] text-[#B85035] border-[#ECCAC0]',
    dot: 'bg-[#B85035]',
  },
  amber: {
    num: 'text-[#B87A1E]',
    iconBg: 'bg-[#FAF3E3] text-[#B87A1E] border-[#E8D4AE]',
    dot: 'bg-[#B87A1E]',
  },
  graphite: {
    num: 'text-[#4F4B45]',
    iconBg: 'bg-[#EFECE6] text-[#171614] border-[#D8D0C4]',
    dot: 'bg-[#4F4B45]',
  },
  bronze: {
    num: 'text-[#9A5B2A]',
    iconBg: 'bg-[#F8EFE6] text-[#9A5B2A] border-[#E4CEB9]',
    dot: 'bg-[#9A5B2A]',
  },
  sage: {
    num: 'text-[#4E6E58]',
    iconBg: 'bg-[#EEF4F0] text-[#4E6E58] border-[#C9DACE]',
    dot: 'bg-[#4E6E58]',
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-26 bg-[#FBF8F3] border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="grid" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="Skills" />

        <div className="border-t border-[#D8CFC2] divide-y divide-[#D8CFC2]">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            const accent = ACCENT_MAP[category.accent];

            return (
              <Reveal key={category.index} delay={0.05 * idx}>
                <div className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-colors duration-200 hover:bg-[#F4EFE6]/65 px-3 -mx-3 rounded-[6px]">
                  {/* Category Identity */}
                  <div className="md:col-span-4 flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border ${accent.iconBg}`}
                    >
                      <Icon className="w-4 h-4 stroke-[1.9]" />
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span className={`text-[12.5px] font-bold tabular-nums ${accent.num}`}>
                        {category.index}
                      </span>
                      <span className="text-[#CEC4B5]" aria-hidden="true">
                        —
                      </span>
                      <h3 className="text-[14px] font-bold tracking-[0.06em] uppercase text-[#171614]">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  {/* Clean Readable Skill List */}
                  <ul className="md:col-span-8 flex flex-wrap gap-x-7 gap-y-2.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-[15.5px] font-medium text-[#262320] inline-flex items-center gap-2.5"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
