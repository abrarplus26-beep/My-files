import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { ProjectModal } from '../ui/ProjectModal';

function ProjectCard({
  project,
  isFeatured,
  onSelect,
}: {
  project: ProjectItem;
  isFeatured: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <GlassCard
      interactive
      as="article"
      className={`group flex flex-col overflow-hidden p-4 sm:p-5 ${
        isFeatured ? 'h-full justify-between' : ''
      }`}
    >
      {/* Interactive card surface opens modal; View Live link inside opens live URL */}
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
        aria-label={`Inspect details for ${project.title}`}
        className="flex h-full flex-col justify-between text-left cursor-pointer rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--navy)]"
      >
        <div>
          {/* Screenshot Container + Hover Overlay */}
          <div
            className={`relative w-full overflow-hidden rounded-[14px] border border-[var(--border)] bg-gradient-to-br from-[var(--pale-blue)] via-[var(--light-blue)] to-[#d6ebf7] ${
              isFeatured ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[16/9]'
            }`}
          >
            {project.imageSrc && !imgFailed ? (
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[var(--navy)]">
                  {project.title}
                </span>
                <span className="mt-1 text-[12px] text-[var(--text-secondary)]">
                  {project.tags.join(' · ')}
                </span>
              </div>
            )}

            {/* Hover Overlay with View Live Button */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#0d347a]/25 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-[var(--navy)] px-4 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-[var(--white)] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--navy-hover)] whitespace-nowrap"
              >
                <span>View Live</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Card Content */}
          <div className="mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className={`font-[family-name:var(--font-display)] font-bold text-[var(--text-primary)] ${
                  isFeatured ? 'text-[22px] sm:text-[24px]' : 'text-[19px]'
                }`}
              >
                {project.title}
              </h3>

              {project.isConcept && (
                <span className="text-[12px] font-medium text-[var(--navy)]">
                  Concept project
                </span>
              )}
            </div>

            <p className="mt-1.5 text-[12px] font-medium text-[var(--text-secondary)]">
              {project.tags.join(' · ')}
            </p>

            <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--text-secondary)] sm:text-[15px]">
              {project.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between pt-3 border-t border-[var(--border)]/70">
          <span className="font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--navy)]">
            View case details
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--navy)] hover:underline whitespace-nowrap"
          >
            <span>View Live</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </GlassCard>
  );
}

export function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const [featuredProject, ...secondaryProjects] = PROJECTS_DATA;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl">
          <h2
            id="work-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.015em] text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Selected Work
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[var(--text-secondary)] sm:text-[16px]">
            Recent websites and booking experiences built for clarity, responsiveness, and real client conversion.
          </p>
        </div>

        {/* Staggered Layout: Project 1 large on the left, Projects 2 & 3 stacked on the right */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {featuredProject && (
            <div className="lg:col-span-7">
              <ProjectCard
                project={featuredProject}
                isFeatured
                onSelect={setSelectedProject}
              />
            </div>
          )}

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFeatured={false}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
