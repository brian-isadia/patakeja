export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 shrink-0">
        <path
          d="M6 27V14a10 10 0 0 1 20 0v13"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M3 27h26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="16"
          cy="15"
          r="3.2"
          fill="currentColor"
          className="text-clay-bright"
        />
      </svg>
      <span className="font-display text-[1.45rem] font-semibold leading-none tracking-[-0.03em] text-current">
        PataKeja
      </span>
    </span>
  );
}
