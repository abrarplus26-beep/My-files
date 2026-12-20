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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[14px] border border-[#111111]/12 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#141417] p-6 sm:p-8 shadow-2xl animate-reveal-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#111111]/10 dark:border-white/10 pb-5">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.05em] text-[#0071E3] dark:text-[#2997FF]">
              {project.tags.join(' · ')}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-[family-name:var(--font-display)] text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#111111] dark:text-[#F5F5F3]"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#111111]/15 dark:border-white/15 bg-transparent text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Preview Visual */}
        <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#0C0C0E]">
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
              <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#111111] dark:text-[#F5F5F3]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Extended Description */}
        <p className="mt-6 text-[15px] leading-[1.7] text-[#111111] dark:text-[#F5F5F3]/90">
          {project.extendedDetails}
        </p>

        {/* Key Highlights */}
        <ul className="mt-6 space-y-2.5 border-t border-[#111111]/10 dark:border-white/10 pt-5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14px] text-[#6B6B6B] dark:text-[#A1A1AA]"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3] dark:text-[#2997FF]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-[#111111]/10 dark:border-white/10">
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
