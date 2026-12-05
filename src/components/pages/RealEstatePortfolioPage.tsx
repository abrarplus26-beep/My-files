import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  X,
} from 'lucide-react';
import {
  REAL_ESTATE_VIDEOS,
  type RealEstateVideoItem,
} from '../../data/realEstateVideos';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

interface RealEstatePortfolioPageProps {
  onBackToPortfolio: () => void;
  onOpenBook: () => void;
  onGoToContact: () => void;
}

export function RealEstatePortfolioPage({
  onBackToPortfolio,
  onOpenBook,
  onGoToContact,
}: RealEstatePortfolioPageProps) {
  const [theaterIndex, setTheaterIndex] = useState<number | null>(null);
  const theaterModalRef = useRef<HTMLDivElement | null>(null);

  const activeTheaterVideo: RealEstateVideoItem | null =
    theaterIndex !== null ? REAL_ESTATE_VIDEOS[theaterIndex] ?? null : null;

  useFocusTrap(Boolean(activeTheaterVideo), theaterModalRef, () =>
    setTheaterIndex(null),
  );

  useEffect(() => {
    if (theaterIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setTheaterIndex((prev) =>
          prev === null ? 0 : (prev + 1) % REAL_ESTATE_VIDEOS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setTheaterIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + REAL_ESTATE_VIDEOS.length) % REAL_ESTATE_VIDEOS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [theaterIndex]);

  return (
    <main id="main-content" className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        {/* Top Navigation Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToPortfolio();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 font-[family-name:var(--font-display)] text-[13px] font-medium text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors hover:bg-[#f5f5f7] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>

          <a
            href="/book"
            onClick={(e) => {
              e.preventDefault();
              onOpenBook();
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors whitespace-nowrap"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book a Discovery Call</span>
          </a>
        </div>

        {/* Apple-Style Monochrome Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[-0.01em] text-[#6e6e73]">
              Portfolio / Real Estate
            </p>
            <h1
              className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#1d1d1f] leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              Real Estate Video Portfolio.
            </h1>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#6e6e73] sm:text-[17px]">
              Curated real estate video reels and property walkthroughs embedded directly below. Play any reel inline or expand into theater mode.
            </p>
          </div>

          <div className="flex items-center gap-6 text-[13px] text-[#6e6e73] shrink-0">
            <div>
              <span className="block font-[family-name:var(--font-display)] text-[22px] font-bold text-[#1d1d1f] tabular-nums">
                {String(REAL_ESTATE_VIDEOS.length).padStart(2, '0')}
              </span>
              <span>Featured Reels</span>
            </div>
            <div className="h-8 w-px bg-black/10" aria-hidden="true" />
            <div>
              <span className="block font-[family-name:var(--font-display)] text-[22px] font-bold text-[#1d1d1f]">
                4K / HD
              </span>
              <span>YouTube Showcase</span>
            </div>
          </div>
        </div>

        {/* 2x2 Embedded YouTube Video Showcase Grid */}
        <section
          aria-label="Real estate video showcase grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {REAL_ESTATE_VIDEOS.map((video, index) => (
            <GlassCard
              key={video.id}
              as="article"
              interactive
              className="flex flex-col overflow-hidden p-4 sm:p-5"
            >
              {/* Embedded 16:9 YouTube Player */}
              <div className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-black/[0.08] bg-[#111111]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
                  title={video.title}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              {/* Video Editorial Metadata */}
              <div className="mt-5 flex-1">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#6e6e73]">
                  <span className="font-mono tabular-nums text-[#1d1d1f] font-semibold">
                    {video.indexLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{video.category}</span>
                </div>

                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-bold tracking-[-0.015em] text-[#1d1d1f]">
                  {video.title}
                </h2>

                <p className="mt-2 text-[14px] leading-[1.65] text-[#6e6e73]">
                  {video.description}
                </p>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-black/[0.08]">
                <button
                  type="button"
                  onClick={() => setTheaterIndex(index)}
                  className="inline-flex items-center gap-1.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#1d1d1f] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Theater View</span>
                </button>

                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors whitespace-nowrap"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </GlassCard>
          ))}
        </section>

        {/* Bottom Monochrome Callout */}
        <section className="mt-10 rounded-[24px] border border-black/[0.08] bg-[#1d1d1f] p-7 text-white sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#a1a1a6]">
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>Real Estate Digital Presence</span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.02em] text-white sm:text-[28px]">
                Want a high-converting site for your real estate listings?
              </h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#a1a1a6] sm:text-[15px]">
                Combine property film showcases with instant buyer inquiry workflows and automated call booking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                variant="secondary"
                withArrow
                href="/book"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenBook();
                }}
              >
                Book a Meeting
              </Button>
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/25 px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-white transition-colors hover:bg-white/10 cursor-pointer whitespace-nowrap"
              >
                Send a Message
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Monochrome Theater Lightbox */}
      {activeTheaterVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theater-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setTheaterIndex(null)}
        >
          <div
            ref={theaterModalRef}
            className="w-full max-w-5xl rounded-[24px] border border-white/15 bg-[#161617] p-4 sm:p-6 text-white shadow-2xl animate-reveal-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#a1a1a6]">
                  <span className="font-mono tabular-nums text-white">
                    {activeTheaterVideo.indexLabel} /{' '}
                    {String(REAL_ESTATE_VIDEOS.length).padStart(2, '0')}
                  </span>{' '}
                  · {activeTheaterVideo.category}
                </p>
                <h3
                  id="theater-video-title"
                  className="mt-0.5 font-[family-name:var(--font-display)] text-[19px] font-bold text-white"
                >
                  {activeTheaterVideo.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setTheaterIndex(null)}
                aria-label="Close theater view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-[16px] bg-black">
              <iframe
                key={activeTheaterVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeTheaterVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeTheaterVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTheaterIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + REAL_ESTATE_VIDEOS.length) %
                          REAL_ESTATE_VIDEOS.length,
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[13px] font-medium text-white hover:bg-white/20 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTheaterIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev + 1) % REAL_ESTATE_VIDEOS.length,
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[13px] font-medium text-white hover:bg-white/20 cursor-pointer whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href={activeTheaterVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#a1a1a6] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Open on YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
