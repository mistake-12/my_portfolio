interface ScrollIndicatorProps {
  className?: string;
  label?: string;
}

export default function ScrollIndicator({
  className = "",
  label = "Scroll to explore",
}: ScrollIndicatorProps) {
  return (
    <div
      id="scroll-indicator"
      aria-hidden="true"
      className={`pointer-events-none select-none hidden sm:flex absolute bottom-4 lg:bottom-6 [@media(max-height:760px)]:bottom-3 left-1/2 -translate-x-1/2 flex-col items-center gap-2 lg:gap-2.5 [@media(max-height:760px)]:gap-1.5 z-30 ${className}`}
    >
      <span className="font-mono text-xs tracking-[0.24em] uppercase text-white/75 whitespace-nowrap">
        {label}
      </span>

      {/* Animated hairline drop (default motion) */}
      <div className="motion-reduce:hidden relative h-8 lg:h-11 [@media(max-height:760px)]:h-6 w-[1px] overflow-hidden bg-white/15">
        <div className="scroll-track animate-scroll-drop absolute inset-0" />
      </div>

      {/* Static downward cue (prefers-reduced-motion: reduce) */}
      <div className="hidden motion-reduce:flex flex-col items-center">
        <div className="h-5 w-[1px] bg-white/45" />
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className="text-white/75"
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
