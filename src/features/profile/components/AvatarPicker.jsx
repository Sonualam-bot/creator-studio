import { useId, useRef } from 'react';
import { PlusIcon, UserIcon } from '@/components/icons';
import { FIELD_MESSAGE_TONES, FieldMessage } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * Round avatar with a hidden file input. Empty: a placeholder button with a plus badge.
 * With a photo: the photo plus a "Replace Photo" link (frames 3f PRO-001 and PRO-002).
 * @param {object} props
 * @param {string|null} props.avatarUrl
 * @param {string|null} [props.error]
 * @param {string} props.accept                   accepted MIME types, comma separated
 * @param {(file: File) => void} props.onSelectFile
 * @param {{ input: string, upload: string, replace: string, photoAlt: string }} props.labels
 * @param {import('react').Ref<HTMLButtonElement>} [props.ref]  the visible picker button (upload or replace)
 */
export function AvatarPicker({ avatarUrl, error, accept, onSelectFile, labels, ref }) {
  const inputRef = useRef(null);
  const errorId = useId();
  const openPicker = () => inputRef.current?.click();

  const handleChange = (event) => {
    const [file] = event.target.files ?? [];
    event.target.value = '';
    if (file) onSelectFile(file);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        aria-label={labels.input}
        tabIndex={-1}
        onChange={handleChange}
        className="sr-only"
      />

      {avatarUrl ? (
        <>
          <img
            src={avatarUrl}
            alt={labels.photoAlt}
            className="mb-0.5 size-21.5 rounded-full object-cover"
          />
          <button
            ref={ref}
            type="button"
            onClick={openPicker}
            aria-describedby={error ? errorId : undefined}
            className="rounded-sm text-xs text-content-muted underline underline-offset-2 hover:text-content focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
          >
            {labels.replace}
          </button>
        </>
      ) : (
        <button
          ref={ref}
          type="button"
          onClick={openPicker}
          aria-label={labels.upload}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'relative flex size-22.5 items-center justify-center rounded-full bg-surface-placeholder text-on-placeholder transition-colors focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:outline-none',
            error && 'border-2 border-danger',
          )}
        >
          <UserIcon className="size-10" />
          <span className="absolute right-0 bottom-0 flex size-5.5 items-center justify-center rounded-full bg-content text-content-inverse ring-2 ring-surface">
            <PlusIcon className="size-3" />
          </span>
        </button>
      )}

      <FieldMessage id={errorId} tone={FIELD_MESSAGE_TONES.ERROR} className="mt-3.75 text-center">
        {error}
      </FieldMessage>
    </div>
  );
}
