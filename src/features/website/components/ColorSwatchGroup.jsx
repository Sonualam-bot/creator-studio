import { RadioGroup } from '@/components/ui';

/**
 * Colour picker. Each swatch is painted by its `data-site-color` theme (see colors.css).
 * The checked swatch already wears a ring, and keyboard focus always sits on the checked radio,
 * so focus is shown as an outline outside that ring instead of a second ring.
 * @param {object} props
 * @param {string} props.legend
 * @param {string} props.name
 * @param {Array<{ id: string, label: string }>} props.options
 * @param {string} props.value
 * @param {(id: string) => void} props.onChange
 */
export function ColorSwatchGroup(props) {
  return (
    <RadioGroup
      {...props}
      className="mt-7.75 flex gap-7 pl-1.5"
      optionClassName="flex w-9 flex-col items-center gap-2.75"
      renderOption={(option) => (
        <>
          <span
            data-site-color={option.id}
            className="size-9 rounded-full bg-site-accent ring-offset-4 ring-offset-surface peer-checked:ring-2 peer-checked:ring-content-strong peer-focus-visible:outline-2 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-focus"
          />
          <span className="text-2xs tracking-copy whitespace-nowrap text-content-subtle">
            {option.label}
          </span>
        </>
      )}
    />
  );
}
