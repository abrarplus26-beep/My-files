import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../../data/portfolioData';
import { ProjectModal } from '../ui/ProjectModal';

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.09] dark:border-white/10 bg-white dark:bg-[#18191E] p-4 sm:p-5 transition-all duration-200 hover:border-[#6A00F4]/45 dark:hover:border-[#6A00F4]/60 hover:shadow-[0_14px_36px_rgba(106,0,244,0.12)]">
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
        className="flex h-full flex-col justify-between text-left cursor-pointer rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A00F4] dark:focus-visible:outline-[#B6FF2E]"
      >
        <div>
          {/* Screenshot Container + Hover Preview Prompt */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-black/[0.08] dark:border-white/10 bg-[#F4F4F7] dark:bg-[#121313]">
            {project.imageSrc && !imgFailed ? (
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#121313] dark:text-[#F4F4F5]">
                  {project.title}
                </span>
                <span className="mt-1 text-[12px] text-[#52525B] dark:text-[#B4B4BD]">
                  {project.tags.join(' · ')}
                </span>
              </div>
            )}

            {/* Hover Overlay */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B6FF2E] px-5 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#121313] shadow-lg whitespace-nowrap">
                <span>View Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Card Content */}
          <div className="mt-5">
            <h3 className="font-[family-name:var(--font-display)] text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-[#121313] dark:text-[#F4F4F5]">
              {project.title}
            </h3>

            <p className="mt-1.5 text-[12px] font-medium text-[#52525B] dark:text-[#B4B4BD]">
              {project.tags.join(' · ')}
            </p>

            <p className="mt-2.5 text-[14px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[15px]">
              {project.description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 pt-3.5 border-t border-black/[0.08] dark:border-white/10">
          <span className="font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#5B00D6] dark:text-[#B6FF2E]">
            Open project details
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#121313] dark:text-[#F4F4F5] hover:underline whitespace-nowrap"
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
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl">
          <h2
            id="portfolio-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            Portfolio
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            Recent beauty salon websites built with clear service discovery and online booking. Select a project to view details.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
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
