import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { gsap, ScrollTrigger, isReducedMotion } from '../utils/animations';
import { portfolioConfig } from '../config/portfolioConfig';
import RepoLink from './RepoLink';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';
import MagneticButton from './MagneticButton';

const filters = [
  { key: 'featured', label: 'Featured', projects: portfolioConfig.projects.slice(0, 4) },
  ...[
    { key: 'ai', label: 'AI / ML' },
    { key: 'data', label: 'Data Science' },
    { key: 'fullstack', label: 'Full-Stack' },
  ].map(({ key, label }) => ({
    key, label, projects: portfolioConfig.projects.filter((project) => project.groups.includes(key)),
  })),
  { key: 'all', label: 'All', projects: portfolioConfig.projects },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [filter, setFilter] = useState(filters[0]);
  const [selectedProject, setSelectedProject] = useState(null);
  const hasFilteredRef = useRef(false);

  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const visuals = cardRefs.current
        .filter(Boolean)
        .map((card) => card.querySelector('.project-visual-frame'))
        .filter(Boolean);

      if (!hasFilteredRef.current) {
        cardRefs.current.filter(Boolean).forEach((card) => {
          const visual = card.querySelector('.project-visual-frame');
          if (visual) {
            gsap.fromTo(
              visual,
              { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 0.95,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 84%',
                  once: true,
                },
              }
            );
          }
        });
      } else {
        gsap.fromTo(
          visuals,
          { opacity: 0.25, y: 18 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power3.out',
          }
        );
      }
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-b border-white/10 bg-[#121110] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-lime">
              04 // SELECTED ENGINEERING WORK
            </p>
            <h2 className="font-display text-[clamp(1.65rem,7vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] text-white">
              PROJECTS.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((tab) => (
              <button
                key={tab.key}
                aria-pressed={filter === tab}
                type="button"
                onClick={() => {
                  hasFilteredRef.current = true;
                  setFilter(tab);
                }}
                className={`border px-3 py-2.5 font-mono text-[11px] tracking-widest sm:px-4 sm:text-xs sm:tracking-[0.14em] transition-colors ${
                  filter === tab
                    ? 'border-lime bg-lime text-[#121110] font-semibold'
                    : 'border-white/15 bg-transparent text-white/75 hover:border-lime hover:text-lime'
                }`}
              >
                {tab.label.toUpperCase()} ({tab.projects.length})
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Asymmetric Project Showcases */}
        <div className="space-y-20 md:space-y-28">
          {filter.projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                ref={(el) => (cardRefs.current[idx] = el)}
                className="group grid grid-cols-1 items-center gap-8 border-b border-white/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Frame */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  aria-label={`View ${project.title} case study`}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  data-cursor="VIEW"
                  className={`project-visual-frame relative ${project.image ? 'aspect-[16/10]' : 'min-h-[285px] sm:min-h-[390px]'} w-full cursor-pointer overflow-hidden border border-white/15 bg-[#1C1917] transition-colors duration-300 group-hover:border-lime/50 lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectVisual project={project} />
                </div>

                {/* Editorial Spec Column */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-muted">
                    <span className="text-lime">
                      {project.number} // {project.category.toUpperCase()}
                    </span>
                    <span>{project.status.toUpperCase()}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(1.05rem,5vw,2.25rem)] font-extrabold leading-tight tracking-tight text-white transition-colors group-hover:text-lime lg:text-[clamp(1.375rem,2.18vw,2rem)]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                    {project.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="mt-6 grid grid-cols-3 gap-3 [overflow-wrap:anywhere] border-y border-white/10 py-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-[10px] tracking-[0.14em] text-muted">
                          {metric.label.toUpperCase()}
                        </div>
                        <div className="mt-1 font-mono text-xs font-semibold text-white">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/12 bg-[#1C1917] px-3 py-1 font-mono text-[11px] text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      as="button"
                      type="button"
                      cursorLabel="VIEW"
                      onClick={() => setSelectedProject(project)}
                      className="border border-lime bg-lime px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#121110] transition-colors hover:bg-white hover:border-white"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      CASE STUDY
                    </MagneticButton>

                    <RepoLink url={project.repoUrl} />

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-lime transition-colors hover:border-lime"
                      >
                        LIVE DEMO
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {filter.key === 'featured' && (
          <button
            type="button"
            className="mt-14 flex w-full items-center justify-center gap-3 border border-white/20 py-4 font-mono text-xs tracking-widest text-lime transition-colors hover:border-lime"
            onClick={() => {
              hasFilteredRef.current = true;
              setFilter(filters.find((tab) => tab.key === 'all'));
            }}
          >
            SHOW ALL {portfolioConfig.projects.length} PROJECTS
          </button>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
