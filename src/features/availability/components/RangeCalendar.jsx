import { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';
import { DAYS_PER_WEEK, KEYS } from '@/utils/constants';
import { DAY_BASE_CLASSES, DAY_POSITION_CLASSES, RANGE_POSITIONS } from './RangeCalendar.styles';

/** How far each arrow key moves focus, in days. */
const ARROW_STEPS = Object.freeze({
  [KEYS.ARROW_LEFT]: -1,
  [KEYS.ARROW_RIGHT]: 1,
  [KEYS.ARROW_UP]: -DAYS_PER_WEEK,
  [KEYS.ARROW_DOWN]: DAYS_PER_WEEK,
});

const toWeeks = (cells) =>
  Array.from({ length: Math.ceil(cells.length / DAYS_PER_WEEK) }, (_, week) =>
    cells.slice(week * DAYS_PER_WEEK, (week + 1) * DAYS_PER_WEEK),
  );

/** The day that takes the single tab stop: the range start if shown, else the first open day. */
const findTabStop = (cells) =>
  cells.find((cell) => cell && !cell.disabled && cell.position !== RANGE_POSITIONS.NONE) ??
  cells.find((cell) => cell && !cell.disabled);

const NAV_BUTTON = cn(
  FOCUS_RING_CLASSES,
  'inline-flex size-7 items-center justify-center rounded-md text-content-muted hover:bg-surface-sunken disabled:cursor-not-allowed disabled:opacity-40',
);

/**
 * Month grid for picking a date range (C27). Weeks start on Monday; `null` cells pad the first week.
 * One tab stop; arrow keys move between open days (skipping disabled ones), Enter or Space picks.
 * @param {object} props
 * @param {string} props.monthLabel  e.g. "October 2026"
 * @param {string[]} props.weekdays   column headers
 * @param {Array<null | { iso: string, day: number, label: string, disabled: boolean, position: string }>} props.cells
 * @param {(iso: string) => void} props.onPick
 * @param {() => void} props.onPrevious
 * @param {() => void} props.onNext
 * @param {boolean} props.canGoPrevious
 * @param {string} props.previousLabel
 * @param {string} props.nextLabel
 * @param {import('react').ReactNode} [props.footnote]
 */
export function RangeCalendar({
  monthLabel,
  weekdays,
  cells,
  onPick,
  onPrevious,
  onNext,
  canGoPrevious,
  previousLabel,
  nextLabel,
  footnote,
}) {
  const gridRef = useRef(null);
  const tabStop = findTabStop(cells);

  const handleKeyDown = (event) => {
    const step = ARROW_STEPS[event.key];
    const from = cells.findIndex((cell) => cell?.iso === event.target.dataset.iso);
    if (!step || from < 0) return;
    event.preventDefault();
    for (let i = from + step; i >= 0 && i < cells.length; i += step) {
      if (cells[i] && !cells[i].disabled) {
        gridRef.current.querySelector(`[data-iso="${cells[i].iso}"]`).focus();
        return;
      }
    }
  };

  return (
    <div className="rounded-xl border border-stroke px-4 pt-3.5 pb-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          aria-label={previousLabel}
          className={NAV_BUTTON}
        >
          <ChevronLeftIcon />
        </button>
        <h3 aria-live="polite" className="text-body font-semibold text-content-strong">
          {monthLabel}
        </h3>
        <button type="button" onClick={onNext} aria-label={nextLabel} className={NAV_BUTTON}>
          <ChevronRightIcon />
        </button>
      </div>
      <table
        ref={gridRef}
        role="grid"
        aria-label={monthLabel}
        onKeyDown={handleKeyDown}
        className="mt-2.5 w-full table-fixed border-collapse"
      >
        <thead>
          <tr>
            {weekdays.map((weekday) => (
              <th
                key={weekday}
                scope="col"
                className="pb-2.5 text-2xs font-normal text-content-muted"
              >
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {toWeeks(cells).map((week) => (
            <tr key={week.find(Boolean).iso}>
              {week.map((cell, index) =>
                cell ? (
                  <td key={cell.iso} className="p-0">
                    <button
                      type="button"
                      data-iso={cell.iso}
                      tabIndex={cell.iso === tabStop?.iso ? 0 : -1}
                      onClick={() => onPick(cell.iso)}
                      disabled={cell.disabled}
                      aria-label={cell.label}
                      aria-pressed={cell.position !== RANGE_POSITIONS.NONE}
                      className={cn(DAY_BASE_CLASSES, DAY_POSITION_CLASSES[cell.position])}
                    >
                      {cell.day}
                    </button>
                  </td>
                ) : (
                  <td key={`pad-${index}`} className="p-0" />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {footnote && <p className="mt-2 text-2xs text-content-muted">{footnote}</p>}
    </div>
  );
}
