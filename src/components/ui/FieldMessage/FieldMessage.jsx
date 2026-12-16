import { AlertTriangleIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { FIELD_MESSAGE_TONE_CLASSES, FIELD_MESSAGE_TONES } from './FieldMessage.styles';

/**
 * Helper or error text under a field. Errors get an icon and role="alert".
 * @param {object} props
 * @param {string} props.id  referenced by the field's aria-describedby
 * @param {'error'|'hint'} [props.tone]
 */
export function FieldMessage({ id, tone = FIELD_MESSAGE_TONES.HINT, className, children }) {
  if (!children) return null;
  const isError = tone === FIELD_MESSAGE_TONES.ERROR;
  return (
    <p
      id={id}
      role={isError ? 'alert' : undefined}
      className={cn('flex items-center gap-2 text-xs', FIELD_MESSAGE_TONE_CLASSES[tone], className)}
    >
      {isError && <AlertTriangleIcon className="size-3.5 text-content" />}
      {children}
    </p>
  );
}
