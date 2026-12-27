/**
 * Clean Airfolio studio background canvas supporting Light (#FFFFFF) and Dark (#0C0C0E) themes.
 */
export function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#FFFFFF] dark:bg-[#000000] transition-colors duration-200"
    />
  );
}
