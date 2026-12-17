import { useId } from 'react';
import { CalendarIcon, ChevronRightIcon, ClockIcon } from '@/components/icons';
import { Avatar, AVATAR_TONES, Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { cn } from '@/utils/cn';
import { StatusChip } from './StatusChip';
import { STATUS_CHIP_TONES } from './StatusChip.styles';

/**
 * A call request waiting for an answer (C1). Highlighted while its details are open (C23).
 * @param {object} props
 * @param {string} props.name
 * @param {string} props.initials
 * @param {import('react').ReactNode} props.modeIcon
 * @param {string} props.modeSummary   "Video · 30 min"
 * @param {string} props.personLine    "@priya.wellness · First-time booking"
 * @param {string} props.price
 * @param {string} props.respondLabel  "Respond in 22h"
 * @param {string} props.when          "Thu, Oct 8 · 4:00 – 4:30 PM"
 * @param {string} [props.clashNote]   other requests for the same time
 * @param {{ viewDetails: string, viewDetailsLabel: string, decline: string, accept: string }} props.labels
 * @param {boolean} [props.isSelected]
 * @param {boolean} [props.isBusy]     a change is in flight
 * @param {() => void} props.onViewDetails
 * @param {() => void} props.onDecline
 * @param {() => void} props.onAccept
 */
export function RequestCard({
  name,
  initials,
  modeIcon,
  modeSummary,
  personLine,
  price,
  respondLabel,
  when,
  clashNote,
  labels,
  isSelected = false,
  isBusy = false,
  onViewDetails,
  onDecline,
  onAccept,
}) {
  const nameId = useId();
  return (
    <li
      aria-labelledby={nameId}
      className={cn(
        'rounded-2xl border bg-surface p-5 pb-5.5',
        isSelected ? 'border-primary ring-1 ring-primary' : 'border-stroke',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Avatar initials={initials} tone={AVATAR_TONES.SUBTLE} className="size-6 text-2xs" />
            <h3 id={nameId} className="text-body font-semibold text-content-strong">
              {name}
            </h3>
            <span className="ml-2 flex items-center gap-1.5 text-2xs text-content">
              {modeIcon}
              {modeSummary}
            </span>
          </div>
          <p className="mt-0.25 pl-8 text-caption text-content-muted">{personLine}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="text-subheading leading-5 font-semibold text-content-strong">{price}</p>
          <StatusChip tone={STATUS_CHIP_TONES.CAUTION} icon={<ClockIcon className="size-2.5" />}>
            {respondLabel}
          </StatusChip>
        </div>
      </div>
      <p className="mt-2.25 flex items-center gap-2 text-sm text-content-strong">
        <CalendarIcon className="size-3.5 text-content-muted" />
        {when}
      </p>
      {clashNote && (
        <StatusChip icon={<ClockIcon className="size-2.5" />} className="mt-2.25 h-5.25 rounded-md">
          {clashNote}
        </StatusChip>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Button
          variant={BUTTON_VARIANTS.LINK}
          size={BUTTON_SIZES.INLINE}
          onClick={onViewDetails}
          aria-label={labels.viewDetailsLabel}
          className="gap-1 text-sm font-medium"
        >
          {labels.viewDetails}
          <ChevronRightIcon className="size-3.5" />
        </Button>
        <div className="flex gap-2.5">
          <Button
            variant={BUTTON_VARIANTS.PLAIN}
            size={BUTTON_SIZES.XS}
            onClick={onDecline}
            disabled={isBusy}
          >
            {labels.decline}
          </Button>
          <Button size={BUTTON_SIZES.XS} onClick={onAccept} isLoading={isBusy}>
            {labels.accept}
          </Button>
        </div>
      </div>
    </li>
  );
}
