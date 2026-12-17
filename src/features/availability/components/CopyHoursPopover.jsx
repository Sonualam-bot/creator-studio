import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import {
  Button,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  Checkbox,
  FOCUS_RING_CLASSES,
} from '@/components/ui';
import { useDismiss } from '@/hooks';
import { cn } from '@/utils/cn';

/**
 * Where the panel opens. Below, it starts one row under the day (C26 places it over the next
 * row); it flips above the trigger when that would run past the bottom of the viewport.
 */
const PLACEMENTS = Object.freeze({ BELOW: 'below', ABOVE: 'above' });
const PLACEMENT_CLASSES = Object.freeze({
  [PLACEMENTS.BELOW]: 'top-full mt-12.5',
  [PLACEMENTS.ABOVE]: 'bottom-full mb-2',
});

/**
 * The open panel. Mounted only while open, so the ticked days reset each time it opens.
 * Non-modal dialog: focus moves in on open, Escape or Cancel returns it to the trigger.
 */
function CopyHoursPanel({ copy, title, summary, targets, statuses, onCopy, onClose }) {
  const [picked, setPicked] = useState(() => targets.filter((t) => t.preselected).map((t) => t.id));
  const [placement, setPlacement] = useState(PLACEMENTS.BELOW);
  const panelRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const panel = panelRef.current.getBoundingClientRect();
    const trigger = panelRef.current.parentElement.getBoundingClientRect();
    // Flip only when the panel fits whole above the trigger; otherwise the page can scroll.
    if (panel.bottom > window.innerHeight && panel.height < trigger.top) {
      setPlacement(PLACEMENTS.ABOVE);
    }
  }, []);

  useEffect(() => {
    panelRef.current.querySelector('input:not(:disabled)')?.focus({ preventScroll: true });
  }, []);

  const toggle = (id, checked) =>
    setPicked((ids) => (checked ? [...ids, id] : ids.filter((other) => other !== id)));
  const same = targets.filter((t) => t.status === statuses.SAME_HOURS);
  const pickedLabels = targets.filter((t) => picked.includes(t.id)).map((t) => t.label);
  const trailingFor = {
    [statuses.SAME_HOURS]: copy.SAME_HOURS,
    [statuses.TURNS_ON]: copy.TURNS_ON,
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-labelledby={titleId}
      className={cn(
        'absolute right-0 z-(--z-dropdown) w-popover rounded-xl border border-stroke bg-surface p-4 shadow-card',
        PLACEMENT_CLASSES[placement],
      )}
    >
      <h3 id={titleId} className="text-sm font-semibold text-content-strong">
        {title}
      </h3>
      <p className="mt-1.5 text-xs text-content-muted">{summary}</p>
      {same.length > 0 && (
        <p className="mt-3 rounded-md bg-surface-subtle px-2.5 py-2 text-xs text-content">
          {copy.NOTHING_TO_COPY(same.map((t) => t.short))}
        </p>
      )}
      <ul className="mt-1.5 flex flex-col">
        {targets.map((target) => {
          const isSame = target.status === statuses.SAME_HOURS;
          const trailing = trailingFor[target.status];
          return (
            <li key={target.id}>
              <Checkbox
                label={target.label}
                checked={isSame || picked.includes(target.id)}
                disabled={isSame}
                onChange={(checked) => toggle(target.id, checked)}
                className="h-9"
                labelClassName={cn('text-caption', isSame ? 'text-content-faint' : 'text-content')}
                trailing={
                  trailing && <span className="text-2xs text-content-subtle">{trailing}</span>
                }
              />
            </li>
          );
        })}
      </ul>
      <p className="mt-1 text-2xs text-content-subtle">{copy.FOOTNOTE}</p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant={BUTTON_VARIANTS.OUTLINE} size={BUTTON_SIZES.XS} onClick={onClose}>
          {copy.CANCEL}
        </Button>
        <Button
          size={BUTTON_SIZES.XS}
          onClick={() => {
            onCopy(picked);
            onClose();
          }}
          disabled={picked.length === 0}
        >
          {picked.length ? copy.CONFIRM(pickedLabels) : copy.CONFIRM_NONE}
        </Button>
      </div>
    </div>
  );
}

/**
 * "Copy" link for a day, with the popover that copies its hours to other days (C26, C26b).
 * Days that already have these hours are shown ticked and disabled. Open state is owned by
 * the caller, so it can compute `targets` only while the popover is open.
 * @param {object} props
 * @param {object} props.copy  AVAILABILITY_COPY.COPY_HOURS plus TRIGGER and TRIGGER_LABEL
 * @param {boolean} props.isOpen
 * @param {() => void} props.onOpen
 * @param {() => void} props.onClose
 * @param {string} props.title
 * @param {string} props.summary  the hours being copied
 * @param {Array<{ id: string, label: string, short: string, status: string, preselected: boolean }>} props.targets
 * @param {{ SAME_HOURS: string, TURNS_ON: string }} props.statuses  status ids
 * @param {(dayIds: string[]) => void} props.onCopy
 */
export function CopyHoursPopover({ copy, isOpen, onOpen, onClose, ...panelProps }) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const close = useCallback(() => onClose(), [onClose]);
  useDismiss(rootRef, isOpen, close, triggerRef);

  const closeAndRefocus = () => {
    close();
    triggerRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="relative flex">
      <button
        ref={triggerRef}
        type="button"
        onClick={isOpen ? closeAndRefocus : onOpen}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={copy.TRIGGER_LABEL}
        className={cn(
          FOCUS_RING_CLASSES,
          'rounded-sm text-caption hover:text-content-strong',
          isOpen ? 'font-semibold text-content-strong' : 'text-content-faint',
        )}
      >
        {copy.TRIGGER}
      </button>
      {isOpen && <CopyHoursPanel copy={copy} onClose={closeAndRefocus} {...panelProps} />}
    </div>
  );
}
