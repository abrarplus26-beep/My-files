/**
 * Subtle violet ambient glows on the #121313 dark canvas (30% primary color budget).
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F9FAFB] dark:bg-[#121313]"
    >
      {/* Top-right soft violet glow */}
      <div
        className="animate-blob-a absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-15 dark:opacity-40 blur-[120px] md:h-[580px] md:w-[580px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(106, 0, 244, 0.45), rgba(106, 0, 244, 0.08) 65%, transparent 100%)',
        }}
      />

      {/* Mid-left subtle violet depth field */}
      <div
        className="animate-blob-b absolute top-[38%] -left-28 h-[360px] w-[360px] rounded-full opacity-30 blur-[120px] md:h-[520px] md:w-[520px]"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(106, 0, 244, 0.35), rgba(106, 0, 244, 0.06) 70%, transparent 100%)',
        }}
      />

      {/* Lower-right muted violet mist */}
      <div
        className="animate-blob-a absolute -bottom-36 right-[12%] h-[340px] w-[340px] rounded-full opacity-30 blur-[120px] md:h-[460px] md:w-[460px]"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(106, 0, 244, 0.28), rgba(18, 19, 19, 0.1) 60%, transparent 100%)',
        }}
      />
    </div>
  );
}
