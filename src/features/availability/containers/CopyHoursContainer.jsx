import { useCallback, useState } from 'react';
import { formatSlots } from '@/utils/time';
import { CopyHoursPopover } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import {
  COPY_TARGET_STATUS,
  selectCopyTargets,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';

const COPY = AVAILABILITY_COPY.WEEKLY;
const COPY_HOURS = AVAILABILITY_COPY.COPY_HOURS;

const NO_TARGETS = Object.freeze([]);
const selectNoTargets = () => NO_TARGETS;

/**
 * Copy link and popover for one day (C26); targets are computed only while its popover is open.
 * @param {object} props
 * @param {{ id: string, label: string }} props.day
 * @param {Array<{ start: number, end: number }>} props.slots
 * @param {boolean} props.isEnabled
 * @param {() => void} props.onCopied
 */
export function CopyHoursContainer({ day, slots, isEnabled, onCopied }) {
  const [isOpen, setIsOpen] = useState(false);
  const targets = useAvailabilityState(isOpen ? selectCopyTargets(day.id) : selectNoTargets);
  const { copyHours } = useAvailabilityActions();
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <CopyHoursPopover
      copy={{ ...COPY_HOURS, TRIGGER: COPY.COPY, TRIGGER_LABEL: COPY.COPY_LABEL(day.label) }}
      isOpen={isOpen}
      onOpen={() => setIsOpen(true)}
      onClose={close}
      title={COPY_HOURS.TITLE(day.label)}
      summary={isEnabled ? formatSlots(slots) : COPY.UNAVAILABLE}
      targets={targets.map((target) => ({
        id: target.day.id,
        label: target.day.label,
        short: target.day.short,
        status: target.status,
        preselected: target.preselected,
      }))}
      statuses={COPY_TARGET_STATUS}
      onCopy={(toDayIds) => {
        copyHours({ fromDayId: day.id, toDayIds });
        onCopied();
      }}
    />
  );
}
