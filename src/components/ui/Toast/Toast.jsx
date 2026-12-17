import { createPortal } from 'react-dom';
import { CheckIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { FOCUS_RING_CLASSES } from '../focusRing';

/**
 * Success message pinned to the bottom centre of the viewport. Always mounted so screen readers
 * hear the message when it appears; hidden while `message` is empty.
 * @param {object} props
 * @param {string} [props.message]
 * @param {{ label: string, onClick: () => void }} [props.action]  e.g. Undo (C32)
 * @param {import('react').ReactNode} [props.icon]  defaults to a check mark
 * @param {string} [props.className]  e.g. the background
 */
export function Toast({ message, action, icon = <CheckIcon />, className }) {
  return createPortal(
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-8 z-(--z-toast) flex justify-center px-6"
    >
      {message && (
        <div
          className={cn(
            'pointer-events-auto inline-flex items-center gap-2.5 rounded-lg bg-accent px-4 py-2.5 text-caption font-medium text-content-inverse shadow-card',
            className,
          )}
        >
          {icon}
          <p>{message}</p>
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className={cn(
                FOCUS_RING_CLASSES,
                'ml-1 rounded-sm font-semibold underline underline-offset-2',
              )}
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>,
    document.body,
  );
}
