// decorative wave divider; `className` sets the fill colour (text-*) of the next section
export default function Wave({ className = "text-white", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className={`block w-full h-10 sm:h-16 ${flip ? "rotate-180" : ""} ${className}`}>
      <path fill="currentColor" d="M0 40C180 90 360 90 540 55C720 20 900 10 1080 40C1220 62 1340 70 1440 50V90H0Z" />
    </svg>
  );
}
