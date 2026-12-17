import { SpinnerIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { UI_COPY } from '@/utils/constants';
import {
  BUTTON_BASE_CLASSES,
  BUTTON_SIZE_CLASSES,
  BUTTON_SIZES,
  BUTTON_VARIANT_CLASSES,
  BUTTON_VARIANTS,
} from './Button.styles';

/**
 * @param {object} props
 * @param {'primary'|'secondary'|'link'|'ghost'|'outline'|'plain'|'brand'|'blocked'|'danger'|'dangerOutline'|'inverse'} [props.variant]
 * @param {'lg'|'md'|'sm'|'dialog'|'xs'|'inline'} [props.size]
 * @param {boolean} [props.fullWidth]
 * @param {boolean} [props.isLoading]  disables the button and shows a spinner
 * @param {import('react').ReactNode} [props.leadingIcon]
 * @param {'button'|'submit'|'reset'} [props.type]
 */
export function Button({
  variant = BUTTON_VARIANTS.PRIMARY,
  size = BUTTON_SIZES.MD,
  fullWidth = false,
  isLoading = false,
  leadingIcon,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        BUTTON_BASE_CLASSES,
        BUTTON_VARIANT_CLASSES[variant],
        BUTTON_SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {isLoading ? <SpinnerIcon className="animate-spin" title={UI_COPY.LOADING} /> : leadingIcon}
      {children}
    </button>
  );
}
