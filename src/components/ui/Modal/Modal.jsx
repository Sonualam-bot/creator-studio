import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/hooks';
import { cn } from '@/utils/cn';
import { MODAL_SIZE_CLASSES, MODAL_SIZES } from './Modal.styles';

/**
 * Accessible dialog rendered in a portal: aria-modal, focus trapped inside, Escape closes,
 * focus returns to the opener on close.
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose           Escape key
 * @param {string} props.labelledBy            id of the dialog title
 * @param {string} [props.describedBy]         id of the dialog description
 * @param {'sm'} [props.size]
 * @param {unknown} [props.contentKey]        change when the content is swapped, to keep focus inside
 * @param {import('react').RefObject<HTMLElement>} [props.returnFocusRef]  focus target on close
 *        when the opener has been removed
 * @param {import('react').ReactNode} props.children
 */
export function Modal({
  isOpen,
  onClose,
  labelledBy,
  describedBy,
  size = MODAL_SIZES.SM,
  contentKey,
  returnFocusRef,
  className,
  children,
}) {
  const panelRef = useRef(null);
  useFocusTrap(panelRef, isOpen, { refocusKey: contentKey, returnFocusRef });

  if (!isOpen) return null;

  const handleKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-(--z-modal) flex items-center justify-center bg-overlay p-6">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full rounded-2xl bg-surface shadow-card focus:outline-none',
          MODAL_SIZE_CLASSES[size],
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
