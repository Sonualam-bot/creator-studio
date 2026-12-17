import { cn } from '@/utils/cn';
import {
  STATUS_CHIP_SIZE_CLASSES,
  STATUS_CHIP_SIZES,
  STATUS_CHIP_TONE_CLASSES,
  STATUS_CHIP_TONES,
} from './StatusChip.styles';

/**
 * Small rounded status label with an optional leading icon.
 * @param {object} props
 * @param {'caution'|'ready'|'live'|'neutral'} [props.tone]
 * @param {'sm'|'md'|'lg'} [props.size]
 * @param {import('react').ReactNode} [props.icon]
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 */
export function StatusChip({
  tone = STATUS_CHIP_TONES.NEUTRAL,
  size = STATUS_CHIP_SIZES.SM,
  icon,
  children,
  className,
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap',
        STATUS_CHIP_SIZE_CLASSES[size],
        STATUS_CHIP_TONE_CLASSES[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
