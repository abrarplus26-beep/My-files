import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';
import { SITE_CONFIG } from '../../data/siteConfig';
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
    const target = document.getElementById('book-calendar') ?? document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[22px] border border-black/12 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#161617] p-6 sm:p-9 shadow-2xl animate-reveal-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 dark:border-white/12 pb-5">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.05em] text-[#6E6E73] dark:text-[#A1A1A6]">
              {project.tags.join(' · ')}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-[family-name:var(--font-display)] text-[26px] sm:text-[30px] font-extrabold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/20 bg-transparent text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#000000] dark:hover:border-[#FFFFFF] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Preview Visual */}
        <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#000000]">
          {project.imageSrc && !imgFailed ? (
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <span className="font-[family-name:var(--font-display)] text-[20px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Extended Description */}
        <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.68] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90">
          {project.extendedDetails}
        </p>

        {/* Key Highlights */}
        <ul className="mt-6 space-y-3 border-t border-black/10 dark:border-white/12 pt-5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[15px] sm:text-[16px] text-[#6E6E73] dark:text-[#A1A1A6]"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-black/10 dark:border-white/12">
          <Button
            variant="primary"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit Live Site</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button
            variant="outline"
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            Book a Meeting
          </Button>
        </div>
      </div>
    </div>
  );
}
