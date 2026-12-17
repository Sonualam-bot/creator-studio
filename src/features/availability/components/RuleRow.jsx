import { Select, SELECT_VARIANTS } from '@/components/ui';

/**
 * One booking rule: a label and a compact select (C5 Booking rules).
 * @param {object} props
 * @param {string} props.label
 * @param {number} props.value
 * @param {Array<{ value: number, label: string }>} props.options
 * @param {(value: number) => void} props.onChange
 */
export function RuleRow({ label, value, options, onChange }) {
  return (
    <li className="flex h-11.25 items-center justify-between gap-3">
      <span aria-hidden="true" className="text-caption text-content">
        {label}
      </span>
      <Select
        label={label}
        value={value}
        options={options}
        onChange={onChange}
        variant={SELECT_VARIANTS.FILLED}
      />
    </li>
  );
}
