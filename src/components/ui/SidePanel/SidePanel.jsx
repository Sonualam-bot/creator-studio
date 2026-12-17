import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/hooks';
import { KEYS } from '@/utils/constants';

/**
 * Dialog that slides in from the right edge over a dimmed page (C23). Focus is trapped inside;
 * Escape or a click on the backdrop closes it, and focus returns to the opener.
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {string} props.labelledBy  id of the panel title
 * @param {import('react').ReactNode} props.children  scrolling content
 * @param {import('react').ReactNode} [props.footer]  pinned actions
 */
export function SidePanel({ isOpen, onClose, labelledBy, children, footer }) {
  const panelRef = useRef(null);
  useFocusTrap(panelRef, isOpen);

  if (!isOpen) return null;

  const handleKeyDown = (event) => {
    if (event.key !== KEYS.ESCAPE) return;
    event.stopPropagation();
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-(--z-modal) bg-overlay-medium"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 right-0 flex w-full max-w-side-panel flex-col bg-surface shadow-card focus:outline-none"
      >
        <div className="flex-1 overflow-y-auto px-7 pt-7">{children}</div>
        {footer && (
          <div className="mx-7 flex justify-end gap-2.5 border-t border-stroke pt-4 pb-7">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
