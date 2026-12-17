import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { Button } from './Button';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenBook?: () => void;
}

export function ProjectModal({ project, onClose, onOpenBook }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useFocusTrap(Boolean(project), modalRef, onClose);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  if (!project) return null;

  const handleBookSimilar = () => {
    onClose();
    if (onOpenBook) {
      onOpenBook();
      return;
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[26px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#191A1F] p-5 sm:p-8 shadow-2xl animate-reveal-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold uppercase tracking-wide text-[#5B00D6] dark:text-[#B6FF2E]">
              Featured Salon Project
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-[family-name:var(--font-display)] text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#121313] dark:text-[#F4F4F5]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-[13px] text-[#52525B] dark:text-[#B4B4BD]">
              {project.tags.join(' · ')}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#F9FAFB] dark:bg-[#121313] text-[#121313] dark:text-[#F4F4F5] hover:border-[#6A00F4] dark:hover:border-[#B6FF2E] cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Preview Visual */}
        <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-black/[0.08] dark:border-white/10 bg-[#F4F4F7] dark:bg-[#121313]">
          {project.imageSrc && !imgFailed ? (
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <span className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-[#121313] dark:text-[#F4F4F5]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Extended Description */}
        <p className="mt-5 text-[15px] leading-[1.7] text-[#121313] dark:text-[#F4F4F5]">
          {project.extendedDetails}
        </p>

        {/* Key Highlights */}
        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14px] text-[#52525B] dark:text-[#B4B4BD]"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8FF] dark:bg-[#251A40] text-[#5B00D6] dark:text-[#B6FF2E]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t border-black/[0.08] dark:border-white/10">
          <Button
            variant="primary"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit Live Site</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button variant="outline" onClick={handleBookSimilar}>
            Book a Meeting
          </Button>
        </div>
      </div>
    </div>
  );
}
