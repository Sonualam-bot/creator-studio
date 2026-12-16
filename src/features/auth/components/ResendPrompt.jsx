import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * "Didn't get a code? Resend in 00:30" (frames 3e, recovery-2). The action becomes clickable when
 * `canResend` is true.
 * @param {object} props
 * @param {string} props.prompt
 * @param {string} props.actionLabel   countdown text or the resend label
 * @param {boolean} props.canResend
 * @param {boolean} [props.isResending]
 * @param {() => void} props.onResend
 * @param {'center'|'start'} [props.align]
 */
export function ResendPrompt({
  prompt,
  actionLabel,
  canResend,
  isResending = false,
  onResend,
  align = 'center',
}) {
  return (
    <p
      aria-live="polite"
      className={cn(
        'flex items-center gap-1 text-xs text-content-muted',
        align === 'center' ? 'justify-center' : 'justify-start',
      )}
    >
      <span>{prompt}</span>
      {canResend ? (
        <Button
          variant={BUTTON_VARIANTS.LINK}
          size={BUTTON_SIZES.INLINE}
          className="text-xs font-normal text-content"
          isLoading={isResending}
          onClick={onResend}
        >
          {actionLabel}
        </Button>
      ) : (
        <span className="text-content">{actionLabel}</span>
      )}
    </p>
  );
}
