import { cn } from '@/utils/cn';

/**
 * Round avatar: the image when there is one, else initials on the dark surface.
 * @param {object} props
 * @param {string} props.initials
 * @param {string|null} [props.src]
 * @param {string} [props.className]  size, e.g. size-8
 */
export function Avatar({ initials, src, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-inverse text-xs font-medium text-content-inverse',
        className,
      )}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" /> : initials}
    </span>
  );
}
