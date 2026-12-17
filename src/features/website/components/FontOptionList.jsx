import { RadioGroup } from '@/components/ui';

/**
 * Font picker. Each option shows a sample in its own font (`data-site-font`, see typography.css).
 * @param {object} props
 * @param {string} props.legend
 * @param {string} props.name
 * @param {string} props.sample  sample text, e.g. "Aa"
 * @param {Array<{ id: string, label: string }>} props.options
 * @param {string} props.value
 * @param {(id: string) => void} props.onChange
 */
export function FontOptionList({ sample, ...props }) {
  return (
    <RadioGroup
      {...props}
      className="mt-6.75 flex flex-col gap-2.5"
      optionClassName="block"
      renderOption={(option) => (
        <span className="flex h-11 items-center gap-3 rounded-control border border-stroke bg-surface-sunken px-3.5 text-content peer-checked:border-content-strong peer-checked:ring-1 peer-checked:ring-content-strong peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2">
          <span data-site-font={option.id} aria-hidden className="font-site text-lg">
            {sample}
          </span>
          <span className="text-caption tracking-copy">{option.label}</span>
        </span>
      )}
    />
  );
}
