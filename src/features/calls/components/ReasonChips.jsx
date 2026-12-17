import { RadioGroup } from '@/components/ui';

/**
 * Pick one reason, shown as pills (C36). Native radios underneath.
 * @param {object} props
 * @param {string} props.legend
 * @param {string} props.name
 * @param {Array<{ id: string, label: string }>} props.options
 * @param {string} props.value
 * @param {(id: string) => void} props.onChange
 */
export function ReasonChips({ legend, name, options, value, onChange }) {
  return (
    <RadioGroup
      legend={legend}
      name={name}
      options={options}
      value={value}
      onChange={onChange}
      legendClassName="text-caption font-semibold text-content-strong"
      className="mt-2.5 flex flex-wrap gap-2"
      optionClassName="cursor-pointer"
      renderOption={(option) => (
        <span className="inline-flex h-8.25 items-center rounded-full border border-stroke px-3.5 text-sm text-content-strong transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-2 peer-focus-visible:ring-focus hover:bg-surface-subtle peer-checked:hover:bg-primary">
          {option.label}
        </span>
      )}
    />
  );
}
