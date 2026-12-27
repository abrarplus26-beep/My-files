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
      <article className="group flex h-full flex-col justify-between rounded-[22px] border border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] p-5 sm:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-1 hover:border-black/30 dark:hover:border-white/30 hover:shadow-[0_18px_36px_rgba(0,0,0,0.07)] dark:hover:shadow-[0_20px_42px_rgba(0,0,0,0.55)]">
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
          className="flex h-full flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F] dark:focus-visible:outline-[#FFFFFF]"
        >
          <div>
            {/* Apple Rounded Project Preview with Monochrome Circle Arrow Button */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#000000]">
              {project.imageSrc && !imgFailed ? (
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-[family-name:var(--font-display)] text-[20px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {project.title}
                  </span>
                  <span className="mt-1 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    {project.tags.join(' · ')}
                  </span>
                </div>
              )}

              {/* Monochrome Floating Circular Arrow Button */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/92 dark:bg-[#161617]/92 text-[#1D1D1F] dark:text-[#F5F5F7] shadow-md backdrop-blur-sm transition-all duration-200 group-hover:bg-[#000000] group-hover:text-white dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#000000]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            {/* Clean Unboxed Meta & Title */}
            <div className="mt-6 border-b border-black/10 dark:border-white/12 pb-5">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tabular-nums text-[#6E6E73] dark:text-[#A1A1A6]">
                {String(index + 1).padStart(2, '0')} · {project.tags.join(' · ')}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                {project.title}
              </h3>
            </div>

            <p className="mt-4 text-[16px] leading-[1.65] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[17px]">
              {project.description}
            </p>
          </div>

          <div className="mt-7 flex items-center justify-between gap-4 pt-2">
            <span className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] transition-opacity group-hover:opacity-75">
              View case preview
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#000000] dark:hover:text-[#FFFFFF] whitespace-nowrap transition-colors"
            >
              <span>Visit Live</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="portfolio-heading"
                className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)' }}
              >
                Portfolio
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
                Selected web design projects built for clarity, visual impact, and mobile speed. Click either project to open the full preview.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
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
