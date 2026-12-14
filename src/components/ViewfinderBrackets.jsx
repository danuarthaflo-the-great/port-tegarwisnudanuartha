/**
 * AR Viewfinder corner brackets.
 * When `lockOnHover` is true, parent must have class `group`;
 * hovering the parent pulls the brackets inward to simulate reticle lock.
 */
export const ViewfinderBrackets = ({
  size = 'md',
  lockOnHover = false,
  bright = false,
  className = '',
}) => {
  const dimClass = size === 'lg' ? 'w-5 h-5' : size === 'sm' ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5';
  const baseColor = bright
    ? 'border-line-light'
    : 'border-text-muted group-hover:border-line-light';

  const offsetIdle = size === 'lg' ? '0px' : '0px';
  const hoverMoveTL = lockOnHover ? 'group-hover:translate-x-[3px] group-hover:translate-y-[3px]' : '';
  const hoverMoveTR = lockOnHover ? 'group-hover:-translate-x-[3px] group-hover:translate-y-[3px]' : '';
  const hoverMoveBL = lockOnHover ? 'group-hover:translate-x-[3px] group-hover:-translate-y-[3px]' : '';
  const hoverMoveBR = lockOnHover ? 'group-hover:-translate-x-[3px] group-hover:-translate-y-[3px]' : '';

  const common = `pointer-events-none absolute ${dimClass} ${baseColor} transition-all duration-base ease-out`;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span
        style={{ top: offsetIdle, left: offsetIdle }}
        className={`${common} border-t border-l ${hoverMoveTL}`}
      />
      <span
        style={{ top: offsetIdle, right: offsetIdle }}
        className={`${common} border-t border-r ${hoverMoveTR}`}
      />
      <span
        style={{ bottom: offsetIdle, left: offsetIdle }}
        className={`${common} border-b border-l ${hoverMoveBL}`}
      />
      <span
        style={{ bottom: offsetIdle, right: offsetIdle }}
        className={`${common} border-b border-r ${hoverMoveBR}`}
      />
    </div>
  );
};

/**
 * Small precision crosshair registration mark.
 */
export const Crosshair = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={`text-text-muted ${className}`}
  >
    <path d="M8 0V5M8 11V16M0 8H5M11 8H16" stroke="currentColor" strokeWidth="1" />
    <circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export default ViewfinderBrackets;
