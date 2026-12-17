import { Button, BUTTON_VARIANTS } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

/**
 * Form shell: fields, full-width primary submit, optional footer. Used by every auth step and
 * the profile form.
 * @param {object} props
 * @param {() => void} props.onSubmit          called without the event (preventDefault handled here)
 * @param {string} props.submitLabel
 * @param {boolean} [props.canSubmit]
 * @param {string} [props.submitVariant]  Button variant for the submit button
 * @param {boolean} [props.isSubmitting]
 * @param {import('react').ReactNode} [props.footer]  content under the submit button
 */
export function Form({
  onSubmit,
  submitLabel,
  canSubmit = true,
  submitVariant = BUTTON_VARIANTS.PRIMARY,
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
      <Button
        type="submit"
        variant={submitVariant}
        fullWidth
        disabled={!canSubmit}
        isLoading={isSubmitting}
      >
        {submitLabel}
      </Button>
      {footer}
    </form>
  );
}
