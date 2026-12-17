import { CheckIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { CHECKBOX_BOX_BASE, CHECKBOX_BOX_CLASSES } from './Checkbox.styles';

const boxState = ({ checked, disabled }) => {
  if (disabled) return CHECKBOX_BOX_CLASSES.disabled;
  return checked ? CHECKBOX_BOX_CLASSES.checked : CHECKBOX_BOX_CLASSES.unchecked;
};

/**
 * Native checkbox with a 20px custom box. The label is visible unless `hideLabel` is set.
 * @param {object} props
 * @param {string} props.label
 * @param {boolean} props.checked
 * @param {(checked: boolean) => void} props.onChange
 * @param {boolean} [props.disabled]
 * @param {boolean} [props.hideLabel]
 * @param {import('react').ReactNode} [props.trailing]  shown at the far end of the row
 * @param {string} [props.className]       the row
 * @param {string} [props.labelClassName]
 */
export function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
  hideLabel = false,
  trailing,
  className,
  labelClassName,
}) {
  return (
    <label className={cn('flex items-center gap-3', className)}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span aria-hidden="true" className={cn(CHECKBOX_BOX_BASE, boxState({ checked, disabled }))}>
        {checked && <CheckIcon className="size-3.5" />}
      </span>
      <span className={cn(hideLabel && 'sr-only', labelClassName)}>{label}</span>
      {trailing && <span className="ml-auto">{trailing}</span>}
    </label>
  );
}
