import { useEffect } from 'react';
import type { RefObject } from 'react';

interface ModalEntry { dialog: HTMLDialogElement; returnTo: HTMLElement | null; parent?: ModalEntry; }
const modals: ModalEntry[] = [];
const entries = new WeakMap<HTMLDialogElement, ModalEntry>();
let savedOverflow = '';

/** Shared nested-dialog lifecycle: native focus containment and one scroll lock. */
export function openModalDialog(dialog: HTMLDialogElement, initialSelector: string): () => void {
  const returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const previousOwner = returnTo?.closest('dialog');
  const entry: ModalEntry = { dialog, returnTo, parent: modals[modals.length - 1] ?? (previousOwner && !previousOwner.open ? entries.get(previousOwner) : undefined) };
  entries.set(dialog, entry);
  if (!modals.length) { savedOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; }
  modals.push(entry);
  if (!dialog.open) dialog.showModal();
  dialog.querySelector<HTMLElement>(initialSelector)?.focus();
  return () => {
    const wasTop = modals[modals.length - 1] === entry;
    const index = modals.indexOf(entry); if (index !== -1) modals.splice(index, 1);
    if (dialog.open) dialog.close();
    if (!modals.length) document.body.style.overflow = savedOverflow;
    if (wasTop) queueMicrotask(() => {
      let candidate: ModalEntry | undefined = entry;
      while (candidate) {
        const target = candidate.returnTo, owner = target?.closest('dialog');
        if (target?.isConnected && (!owner || owner.open) && (!modals.length || modals[modals.length - 1]?.dialog.contains(target))) { target.focus(); return; }
        candidate = candidate.parent;
      }
    });
  };
}
export function useModalDialog(ref: RefObject<HTMLDialogElement>, initialSelector: string) {
  useEffect(() => { if (ref.current) return openModalDialog(ref.current, initialSelector); }, [ref, initialSelector]);
}
