/**
 * Slow-floating, heavily blurred sky-blue blobs positioned behind the glassmorphic
 * surface layer so backdrop-filter blur is visibly active across the viewport.
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-right sky-blue ambient field */}
      <div
        className="animate-blob-a absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full opacity-55 blur-[90px] md:h-[560px] md:w-[560px]"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(115, 179, 217, 0.72), rgba(234, 244, 250, 0.25) 70%, transparent 100%)',
        }}
      />

      {/* Mid-left cool sky wash */}
      <div
        className="animate-blob-b absolute top-[32%] -left-24 h-[360px] w-[360px] rounded-full opacity-50 blur-[100px] md:h-[500px] md:w-[500px]"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(115, 179, 217, 0.6), rgba(234, 244, 250, 0.2) 72%, transparent 100%)',
        }}
      />

      {/* Lower-right subtle navy-tinted sky depth */}
      <div
        className="animate-blob-a absolute -bottom-32 right-[14%] h-[340px] w-[340px] rounded-full opacity-40 blur-[96px] md:h-[460px] md:w-[460px]"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(13, 52, 122, 0.16), rgba(115, 179, 217, 0.45) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
