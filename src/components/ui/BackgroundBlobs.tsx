/**
 * Minimal architectural canvas backdrop matching the Operator.X editorial aesthetic.
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAFAFA] dark:bg-[#0A0A0A] transition-colors duration-200"
    >
      <div className="editorial-grid-bg h-full w-full opacity-70" />
    </div>
  );
}
