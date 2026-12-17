import { useId } from 'react';
import { cn } from '@/utils/cn';
import {
  SETTINGS_CARD_BODY_CLASSES,
  SETTINGS_CARD_PADDING_CLASSES,
  SETTINGS_CARD_SIZES,
  SETTINGS_CARD_TITLE_CLASSES,
} from './SettingsCard.styles';

/**
 * Bordered card with a title and description (Weekly hours, Unavailable days, Booking rules…).
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {'lg'|'md'} [props.size]
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 */
export function SettingsCard({
  title,
  description,
  size = SETTINGS_CARD_SIZES.MD,
  children,
  className,
}) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'rounded-2xl border border-stroke bg-surface',
        SETTINGS_CARD_PADDING_CLASSES[size],
        className,
      )}
    >
      <h2
        id={titleId}
        className={cn('font-semibold text-content-strong', SETTINGS_CARD_TITLE_CLASSES[size])}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('text-content-muted', SETTINGS_CARD_BODY_CLASSES[size])}>{description}</p>
      )}
      {children}
    </section>
  );
}
