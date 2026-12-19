import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../../data/portfolioData';
import { ProjectModal } from '../ui/ProjectModal';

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
        className="flex h-full flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
      >
        <div>
          {/* Framed Editorial Screenshot */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-black/[0.14] dark:border-white/[0.14] bg-[#F0F0F2] dark:bg-[#141416]">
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
                <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                  {project.title}
                </span>
                <span className="mt-1 text-[12px] text-[#59595E] dark:text-[#9C9CA3]">
                  {project.tags.join(' · ')}
                </span>
              </div>
            )}

            {/* Hover Reveal */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#FAFAFA] px-5 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#0A0A0A] shadow-lg whitespace-nowrap">
                <span>View Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Editorial Meta & Title */}
          <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-black/[0.12] dark:border-white/[0.12] pb-4">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums text-[#59595E] dark:text-[#9C9CA3]">
                {String(index + 1).padStart(2, '0')} · {project.tags.join(' / ')}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#0A0A0A] dark:text-[#F5F5F5]">
                {project.title}
              </h3>
            </div>

            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[#59595E] dark:text-[#9C9CA3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A] dark:group-hover:text-[#F5F5F5]"
            />
          </div>

          <p className="mt-4 text-[14px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4">
            Open project details
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#59595E] dark:text-[#9C9CA3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] whitespace-nowrap transition-colors"
          >
            <span>Visit Live</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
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
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="portfolio-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
            >
              Portfolio
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[16px]">
              Recent beauty salon websites built with clear service discovery and online booking. Select a project to open the preview.
            </p>
          </div>
        </div>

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
