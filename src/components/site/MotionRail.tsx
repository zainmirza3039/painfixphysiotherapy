import type { CSSProperties, ReactNode } from "react";

type MotionRailProps = {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  duration?: string;
  reverse?: boolean;
};

/**
 * A low-distraction, continuously moving card rail.
 * The repeated visual group is hidden from assistive technology and removed
 * from keyboard interaction; the first group remains the canonical link set.
 */
export function MotionRail({
  children,
  ariaLabel,
  className = "",
  duration = "48s",
  reverse = false,
}: MotionRailProps) {
  return (
    <div
      className={`motion-rail ${className}`}
      role="region"
      aria-label={ariaLabel}
      style={{ "--motion-rail-duration": duration } as CSSProperties}
    >
      <div
        className={`motion-rail__viewport ${reverse ? "motion-rail__viewport--reverse" : ""}`}
      >
        <div className="motion-rail__track">
          <div className="motion-rail__group">{children}</div>
          <div className="motion-rail__group" aria-hidden="true" inert>
            {children}
          </div>
        </div>
      </div>
      <p className="sr-only">
        Cards move slowly across this section. Focus a card to pause the movement.
      </p>
    </div>
  );
}
