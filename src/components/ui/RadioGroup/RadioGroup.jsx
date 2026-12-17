import { cn } from '@/utils/cn';

/**
 * Single-choice group of native radios, so arrow keys, Tab and form semantics work for free.
 * Each radio is visually hidden and comes before its option visual, so the visual can style
 * itself with `peer-checked:` and `peer-focus-visible:`.
 * @param {object} props
 * @param {string} props.legend
 * @param {string} props.name  radio group name
 * @param {Array<{ id: string, label: string }>} props.options
 * @param {string} props.value  id of the checked option
 * @param {(id: string) => void} props.onChange
 * @param {(option: { id: string, label: string }) => import('react').ReactNode} props.renderOption
 * @param {string} [props.className]  layout of the options
 * @param {string} [props.optionClassName]  layout of each option
 * @param {string} [props.legendClassName]
 */
export function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  renderOption,
  className,
  optionClassName,
  legendClassName,
}) {
  return (
    <fieldset>
      <legend className={cn('text-caption font-medium text-content-muted', legendClassName)}>
        {legend}
      </legend>
      <div className={className}>
        {options.map((option) => (
          <label key={option.id} className={optionClassName}>
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === value}
              onChange={() => onChange(option.id)}
              className="peer sr-only"
            />
            {renderOption(option)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
