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
      <article className="group flex h-full flex-col justify-between rounded-[14px] border border-[#111111]/10 dark:border-white/10 bg-[#ECECEA]/55 dark:bg-[#141417] p-5 sm:p-6 shadow-[0_2px_10px_rgba(17,17,17,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-1 hover:border-[#0071E3]/50 dark:hover:border-[#2997FF]/50 hover:shadow-[0_18px_36px_rgba(17,17,17,0.07)] dark:hover:shadow-[0_20px_42px_rgba(0,0,0,0.45)]">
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
          className="flex h-full flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071E3]"
        >
          <div>
            {/* Airfolio Rounded 10px Project Preview with Top-Right Circle Arrow Button */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#ECECEA] dark:bg-[#141417]">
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
                  <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#111111] dark:text-[#F5F5F3]">
                    {project.title}
                  </span>
                  <span className="mt-1 text-[12px] text-[#6B6B6B] dark:text-[#A1A1AA]">
                    {project.tags.join(' · ')}
                  </span>
                </div>
              )}

              {/* Airfolio Floating Circular Arrow Button */}
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/92 dark:bg-[#141417]/92 text-[#111111] dark:text-[#F5F5F3] shadow-md backdrop-blur-sm transition-all duration-200 group-hover:bg-[#0071E3] group-hover:text-white dark:group-hover:bg-[#2997FF] dark:group-hover:text-[#0C0C0E]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            {/* Clean Unboxed Airfolio Meta & Title */}
            <div className="mt-5 border-b border-[#111111]/[0.1] dark:border-white/[0.1] pb-4">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums text-[#6B6B6B] dark:text-[#A1A1AA]">
                {String(index + 1).padStart(2, '0')} · {project.tags.join(' · ')}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#111111] dark:text-[#F5F5F3]">
                {project.title}
              </h3>
            </div>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[15px]">
              {project.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 pt-2">
            <span className="font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#111111] dark:text-[#F5F5F3] group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
              View case preview
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#0071E3] dark:hover:text-[#2997FF] whitespace-nowrap transition-colors"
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
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Selected Works · 2025—26)
              </p>
              <h2
                id="portfolio-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
              >
                Portfolio
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[16px]">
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
