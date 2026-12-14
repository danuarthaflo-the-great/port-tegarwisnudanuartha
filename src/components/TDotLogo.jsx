/**
 * Monochrome T-dot signature mark adapted from the original TWD logo.
 * Uses currentColor so it inherits monochrome design tokens cleanly.
 */
export const TDotMark = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Geometric T with cutout pocket on lower-right stem */}
    <path
      d="M14 10H50V18.5H36.5V29C32.5 29 29.8 31.6 29.8 35.6V41.8C29.8 45 32 47.4 35 47.8V54H27.5V18.5H14V10Z"
      fill="currentColor"
    />
    {/* Rounded-square viewfinder dot */}
    <rect x="33.5" y="32.5" width="13.5" height="13.5" rx="3" fill="currentColor" />
    {/* Inner lens aperture dot */}
    <circle cx="42.5" cy="41.5" r="2.3" fill="rgb(var(--color-bg))" />
  </svg>
);

export const TDotLogo = ({ showWordmark = true, size = 28 }) => (
  <span className="inline-flex items-center gap-3 select-none">
    <span className="inline-flex items-center justify-center border border-border bg-surface p-1 text-text-primary transition-colors duration-fast group-hover:border-line-light">
      <TDotMark size={size} />
    </span>
    {showWordmark && (
      <span className="flex flex-col text-left leading-none">
        <span className="font-sans text-xs font-extrabold tracking-tight text-text-primary uppercase">
          Tegar W.D.
        </span>
        <span className="font-mono text-[10px] tracking-widest text-text-muted uppercase mt-1">
          T-DOT // AR
        </span>
      </span>
    )}
  </span>
);

export default TDotLogo;
