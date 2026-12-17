import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { CheckIcon, ChevronDownIcon } from '@/components/icons';
import { useDismiss } from '@/hooks';
import { cn } from '@/utils/cn';
import { ACTIVATION_KEYS, KEYS } from '@/utils/constants';

const STEP_KEYS = Object.freeze({ [KEYS.ARROW_DOWN]: 1, [KEYS.ARROW_UP]: -1 });
/** Options shown above the selected one when the list opens. */
const OPTIONS_ABOVE_SELECTED = 2;
const OPEN_KEYS = Object.freeze([KEYS.ARROW_DOWN, KEYS.ARROW_UP, ...ACTIVATION_KEYS]);

/** Index of the next option in `direction` that is not in use, or `from` if none. */
function nextEnabled(options, from, direction) {
  for (let i = from + direction; i >= 0 && i < options.length; i += direction) {
    if (!options[i].inUse) return i;
  }
  return from;
}

/**
 * Time picker with a listbox popup (C25). Times already in the day's hours are shown but
 * disabled, marked "In use". Keyboard: arrows move, Enter picks, Escape closes.
 * @param {object} props
 * @param {string} props.label  accessible name
 * @param {number} props.value  minutes after midnight
 * @param {Array<{ value: number, label: string, inUse: boolean }>} props.options
 * @param {(value: number) => void} props.onChange
 * @param {string} props.inUseLabel
 * @param {string} props.hint  footer of the list
 */
export function TimeSelect({ label, value, options, onChange, inUseLabel, hint }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const baseId = useId();
  const optionId = (index) => `${baseId}-option-${index}`;
  const selectedIndex = options.findIndex((option) => option.value === value);

  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(rootRef, isOpen, close, triggerRef);

  // On open, show a little context above the selected time (C25: two earlier times are visible).
  useEffect(() => {
    const list = listRef.current;
    if (!isOpen || !list) return;
    list.focus();
    const selected = list.querySelector('[aria-selected="true"]');
    if (selected)
      list.scrollTop = selected.offsetTop - selected.offsetHeight * OPTIONS_ABOVE_SELECTED;
  }, [isOpen]);

  // Keep the active option in view, scrolling only the list (not the page).
  useEffect(() => {
    const list = listRef.current;
    const option = list && list.querySelector(`#${CSS.escape(`${baseId}-option-${activeIndex}`)}`);
    if (!isOpen || !option) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    const bottom = option.offsetTop + option.offsetHeight;
    if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [isOpen, activeIndex, baseId]);

  const open = () => {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : nextEnabled(options, -1, 1));
    setIsOpen(true);
  };

  const pick = (index) => {
    if (options[index]?.inUse) return;
    onChange(options[index].value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event) => {
    if (!OPEN_KEYS.includes(event.key)) return;
    event.preventDefault();
    open();
  };

  const handleListKeyDown = (event) => {
    const step = STEP_KEYS[event.key];
    if (step) {
      event.preventDefault();
      setActiveIndex((index) => nextEnabled(options, index, step));
    } else if (ACTIVATION_KEYS.includes(event.key)) {
      event.preventDefault();
      pick(activeIndex);
    } else if (event.key === KEYS.ESCAPE) {
      event.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === KEYS.TAB) {
      // Hand focus to the trigger first, so Tab carries on from there once the list closes.
      triggerRef.current?.focus();
      setIsOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${label}: ${options[selectedIndex]?.label ?? ''}`}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'inline-flex h-8.5 items-center gap-2 rounded-lg border bg-surface px-2.5 text-caption font-medium text-content-strong focus-visible:outline-none',
          isOpen
            ? 'border-primary ring-1 ring-primary'
            : 'border-stroke focus-visible:ring-2 focus-visible:ring-focus',
        )}
      >
        {options[selectedIndex]?.label}
        <ChevronDownIcon className="size-3 text-content-muted" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 z-(--z-dropdown) mt-1.5 w-listbox rounded-lg border border-stroke bg-surface shadow-card">
          <ul
            ref={listRef}
            role="listbox"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
            onKeyDown={handleListKeyDown}
            className="relative max-h-49.5 overflow-y-auto p-1.5 focus:outline-none"
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={optionId(index)}
                role="option"
                aria-selected={index === selectedIndex}
                aria-disabled={option.inUse || undefined}
                onPointerMove={() => !option.inUse && setActiveIndex(index)}
                onClick={() => pick(index)}
                className={cn(
                  'flex h-8.25 items-center justify-between rounded-md px-2.5 text-caption',
                  option.inUse
                    ? 'cursor-not-allowed text-on-disabled'
                    : 'cursor-pointer text-content-strong',
                  index === activeIndex && !option.inUse && 'bg-surface-sunken',
                  index === selectedIndex && 'font-semibold',
                )}
              >
                {option.label}
                {option.inUse && <span className="text-2xs">{inUseLabel}</span>}
                {index === selectedIndex && <CheckIcon className="size-3.5 text-content-muted" />}
              </li>
            ))}
          </ul>
          <p className="border-t border-stroke px-1.5 pt-1.5 pb-2 text-2xs leading-3.5 text-content-subtle">
            {hint}
          </p>
        </div>
      )}
    </div>
  );
}
