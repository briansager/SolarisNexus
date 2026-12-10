import { useRef } from 'react';
import type { ReactNode } from 'react';

/** Native disclosure with Escape returning focus to its visible summary. */
export default function InfoDisclosure({ label, children, className = '', ariaLabel }: { label: string; children: ReactNode; className?: string; ariaLabel?: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  return <details ref={details} className={`inline-info ${className}`} onKeyDown={event => {
    if (event.key === 'Escape' && details.current?.open) { event.preventDefault(); event.stopPropagation(); details.current.open = false; details.current.querySelector('summary')?.focus(); }
  }}><summary aria-label={ariaLabel}>{label}</summary><div className="info-content">{children}</div></details>;
}
