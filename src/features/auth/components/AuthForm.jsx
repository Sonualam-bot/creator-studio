import { Button } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * Form shell shared by every auth step: fields, full-width primary submit, optional footer.
 * @param {object} props
 * @param {() => void} props.onSubmit          called without the event (preventDefault handled here)
 * @param {string} props.submitLabel
 * @param {boolean} [props.canSubmit]
 * @param {boolean} [props.isSubmitting]
 * @param {import('react').ReactNode} [props.footer]  content under the submit button
 */
export function AuthForm({
  onSubmit,
  submitLabel,
  canSubmit = true,
  isSubmitting = false,
  footer,
  className,
  children,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    if (canSubmit && !isSubmitting) onSubmit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className={cn('flex flex-col gap-6', className)}>
      {children}
      <Button type="submit" fullWidth disabled={!canSubmit} isLoading={isSubmitting}>
        {submitLabel}
      </Button>
      {footer}
    </form>
  );
}
