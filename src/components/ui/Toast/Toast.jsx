import { createPortal } from 'react-dom';
import { CheckIcon } from '@/components/icons';
import { cn } from '@/utils/cn';

/**
 * Success message pinned to the bottom centre of the viewport. Always mounted so screen readers
 * hear the message when it appears; hidden while `message` is empty.
 * @param {object} props
 * @param {string} [props.message]
 * @param {string} [props.className]
 */
export function Toast({ message, className }) {
  return createPortal(
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-8 z-(--z-toast) flex justify-center px-6"
    >
      {message && (
        <p
          className={cn(
            'inline-flex items-center gap-2.5 rounded-lg bg-accent px-4 py-2.5 text-caption font-medium text-content-inverse shadow-card',
            className,
          )}
        >
          <CheckIcon />
          {message}
        </p>
      )}
    </div>,
    document.body,
  );
}
