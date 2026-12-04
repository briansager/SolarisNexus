import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/** A bounded desktop inspector becomes a native modal sheet on smaller screens. */
export default function SkillDetailsPanel({ id, titleId, title, onClose, children, forceDialog = false }: {
  id: string; titleId: string; title: string; onClose: () => void; children: ReactNode; forceDialog?: boolean;
}) {
  const [sheet, setSheet] = useState(() => forceDialog || window.matchMedia('(max-width: 1099px)').matches);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1099px)');
    const change = () => setSheet(forceDialog || media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, [forceDialog]);
  useEffect(() => {
    const overflow = document.body.style.overflow;
    if (sheet) { if (dialog.current && !dialog.current.open) dialog.current.showModal(); document.body.style.overflow = 'hidden'; }
    heading.current?.focus();
    return () => { if (sheet) document.body.style.overflow = overflow; };
  }, [sheet, title]);
  const content = <><div className="flex items-start justify-between gap-3 border-b border-slate-700 pb-3">
    <h3 ref={heading} tabIndex={-1} id={titleId} className="text-base font-semibold text-amber-100 outline-none">{title}</h3>
    <button type="button" aria-label="Close skill details" className="workspace-action shrink-0" onClick={onClose}>Close</button>
  </div>{children}</>;
  return sheet ? <dialog ref={dialog} id={id} aria-labelledby={titleId} className="forte-details forte-sheet" onCancel={event => { event.preventDefault(); onClose(); }}>{content}</dialog>
    : <aside id={id} role="region" aria-labelledby={titleId} className="forte-details" onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); onClose(); } }}>{content}</aside>;
}
