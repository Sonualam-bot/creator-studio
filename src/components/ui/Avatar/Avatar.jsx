import { cn } from '@/utils/cn';
import { AVATAR_TONE_CLASSES, AVATAR_TONES } from './Avatar.styles';

/**
 * Round avatar: the image when there is one, else initials.
 * @param {object} props
 * @param {string} props.initials
 * @param {string|null} [props.src]
 * @param {'inverse'|'subtle'|'raised'} [props.tone]
 * @param {string} [props.className]  size and type size, e.g. size-8 text-xs
 */
export function Avatar({ initials, src, tone = AVATAR_TONES.INVERSE, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-medium',
        AVATAR_TONE_CLASSES[tone],
        className,
      )}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" /> : initials}
    </span>
  );
}
