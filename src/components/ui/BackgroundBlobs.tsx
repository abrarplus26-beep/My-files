/**
 * Subtle, slow-floating monochrome ambient depth fields behind frosted glass surfaces.
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-right soft platinum field */}
      <div
        className="animate-blob-a absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full opacity-60 blur-[100px] md:h-[560px] md:w-[560px]"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(210, 210, 215, 0.55), rgba(245, 245, 247, 0.25) 70%, transparent 100%)',
        }}
      />

      {/* Mid-left light graphite wash */}
      <div
        className="animate-blob-b absolute top-[32%] -left-24 h-[360px] w-[360px] rounded-full opacity-55 blur-[110px] md:h-[500px] md:w-[500px]"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(220, 220, 226, 0.5), rgba(245, 245, 247, 0.18) 72%, transparent 100%)',
        }}
      />

      {/* Lower-right subtle charcoal-tinted mist */}
      <div
        className="animate-blob-a absolute -bottom-32 right-[14%] h-[340px] w-[340px] rounded-full opacity-45 blur-[100px] md:h-[460px] md:w-[460px]"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(29, 29, 31, 0.06), rgba(229, 229, 234, 0.4) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}

