import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { ProjectVisual } from './ProjectVisuals';
import { Reveal, SMOOTH_EASE, SectionHeading } from './Reveal';

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const primaryProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((p) => p.id !== primaryProject.id);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-26 surface-ivory-band border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="contours" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading title="Projects" />

        {/* Primary Showcase: Charge-Guard */}
        <Reveal>
          <article className="pb-14 md:pb-16 border-b border-[#DDD3C5]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <ProjectVisual type={primaryProject.visualType} />
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-semibold">
                  <span className="text-[#B85035]">{primaryProject.status}</span>
                  <span className="text-[#CEC4B5]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#736D63] font-medium">{primaryProject.period}</span>
                </div>

                <h3 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-[-0.03em] text-[#171614] leading-[1.08]">
                  {primaryProject.title}
                </h3>
                <p className="mt-1.5 text-[16px] font-medium text-[#4F4B45]">
                  {primaryProject.subtitle}
                </p>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#4F4B45]">
                  {primaryProject.problem}
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#262320]">
                  {primaryProject.contribution}
                </p>

                <p className="mt-5 text-[13.5px] font-semibold text-[#171614]">
                  {primaryProject.technologies.join(' · ')}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {primaryProject.githubUrl && (
                    <a
                      href={primaryProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveProject(primaryProject)}
                    className="btn-secondary inline-flex items-center gap-1.5 px-5 py-3 text-[13.5px] font-semibold cursor-pointer"
                  >
                    <span>More Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Secondary Projects */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
          {otherProjects.map((project, idx) => (
            <Reveal key={project.id} delay={0.08 * idx}>
              <article className="h-full flex flex-col">
                <ProjectVisual type={project.visualType} />

                <div className="mt-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-medium">
                    <span className="text-[#4F4B45] font-semibold">{project.status}</span>
                    <span className="text-[#CEC4B5]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#736D63]">{project.period}</span>
                  </div>

                  <h3 className="mt-2.5 text-[23px] font-bold tracking-[-0.02em] text-[#171614]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium text-[#4F4B45]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4F4B45]">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DCD0]">
                    <span className="text-[13px] font-semibold text-[#171614]">
                      {project.technologies.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="clean-link text-[13.5px] font-semibold text-[#B85035] cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] bg-[#121417]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[820px] max-h-[88svh] overflow-y-auto rounded-[12px] bg-[#FBF8F3] shadow-2xl border border-[#E4DCD0]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E4DCD0]">
                <span className="text-[13px] font-medium text-[#736D63]">
                  {activeProject.period} · {activeProject.status}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-[#CEC4B5] text-[#171614] hover:bg-[#171614] hover:text-[#FBF8F3] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                <div>
                  <h3
                    id="project-modal-title"
                    className="text-[28px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#171614]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-[16px] text-[#4F4B45]">{activeProject.subtitle}</p>
                </div>

                <ProjectVisual type={activeProject.visualType} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#B85035] mb-2">
                      Problem
                    </h4>
                    <p className="text-[14.5px] leading-[1.7] text-[#4F4B45]">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#B85035] mb-2">
                      Implementation
                    </h4>
                    <p className="text-[14.5px] leading-[1.7] text-[#4F4B45]">
                      {activeProject.contribution}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E4DCD0]">
                  <h4 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#171614] mb-3">
                    Key Details
                  </h4>
                  <ul className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#262320]">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B85035] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProject.roadmapNotes && activeProject.roadmapNotes.length > 0 && (
                  <div className="rounded-[8px] bg-[#FAF3E3] border border-[#E8D4AE] p-4">
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#9B6514] mb-2">
                      In Progress
                    </h4>
                    <ul className="space-y-1 text-[14px] text-[#5E4114]">
                      {activeProject.roadmapNotes.map((note) => (
                        <li key={note}>— {note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-5 border-t border-[#E4DCD0] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13.5px] font-semibold text-[#171614]">
                    {activeProject.technologies.join(' · ')}
                  </p>

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold"
                    >
                      <Github className="w-4 h-4" />
                      <span>Open GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
