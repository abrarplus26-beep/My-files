import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../../data/portfolioData';
import { ProjectModal } from '../ui/ProjectModal';
import { Reveal } from '../ui/Reveal';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Reveal delayMs={index * 110} className="h-full">
      <article className="group flex h-full flex-col justify-between">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onSelect(project)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          aria-label={`Open preview popup for ${project.title}`}
          className="flex h-full flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC5102]"
        >
          <div>
            {/* Operator.X Sharp 4px Media Showcase */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-black/[0.12] bg-[#F5F5F5]">
              {project.imageSrc && !imgFailed ? (
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#0D0D0D]">
                    {project.title}
                  </span>
                  <span className="mt-1 text-[12px] text-[#52525B]">
                    {project.tags.join(' · ')}
                  </span>
                </div>
              )}

              {/* Hover Blaze Orange Reveal */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#FC5102] px-5 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#FFFFFF] shadow-lg whitespace-nowrap">
                  <span>View Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Title + Metadata Header */}
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-black/[0.12] pb-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums text-[#FC5102]">
                  ({String(index + 1).padStart(2, '0')}) · {project.tags.join(' / ')}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#0D0D0D]">
                  {project.title}
                </h3>
              </div>

              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FC5102]"
              />
            </div>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#52525B] sm:text-[15px]">
              {project.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#0D0D0D] underline underline-offset-4 group-hover:text-[#FC5102] transition-colors">
              Open project details
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#52525B] hover:text-[#FC5102] whitespace-nowrap transition-colors"
            >
              <span>Visit Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

interface WorkSectionProps {
  onOpenBook: () => void;
}

export function WorkSection({ onOpenBook }: WorkSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] bg-[#FFFFFF] text-[#0D0D0D] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                Recent Projects
              </p>
              <h2
                id="portfolio-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0D0D0D] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                Portfolio
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                Selected web design projects built for clarity, visual impact, and mobile speed. Click either project to open the full preview.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenBook={onOpenBook}
      />
    </section>
  );
}
