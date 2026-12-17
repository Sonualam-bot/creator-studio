import { useState } from 'react';
import { Button, BUTTON_VARIANTS } from '@/components/ui';
import { formatShortRange, getRangeParts } from '@/utils/time';
import { SettingsCard, UnavailableDayItem } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import { selectDraft, useAvailabilityActions, useAvailabilityState } from '../state';
import { AddUnavailableDaysContainer } from './AddUnavailableDaysContainer';

const COPY = AVAILABILITY_COPY.UNAVAILABLE;

/** Unavailable days card (C5) and its add dialog (C27). */
export function UnavailableDaysContainer() {
  const { unavailableDays } = useAvailabilityState(selectDraft);
  const { removeUnavailableDays } = useAvailabilityActions();
  const [isAdding, setIsAdding] = useState(false);

  return (
    <SettingsCard title={COPY.TITLE} description={COPY.BODY}>
      {unavailableDays.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {unavailableDays.map((range) => {
            const { month, days } = getRangeParts(range);
            return (
              <UnavailableDayItem
                key={range.id}
                month={month}
                days={days}
                title={range.note || COPY.UNTITLED}
                detail={COPY.ALL_DAY}
                removeLabel={COPY.REMOVE(formatShortRange(range))}
                onRemove={() => removeUnavailableDays(range.id)}
              />
            );
          })}
        </ul>
      )}
      <Button
        variant={BUTTON_VARIANTS.PLAIN}
        fullWidth
        onClick={() => setIsAdding(true)}
        className="mt-3.25 h-8.5 text-caption"
      >
        {COPY.ADD}
      </Button>
      <AddUnavailableDaysContainer isOpen={isAdding} onClose={() => setIsAdding(false)} />
    </SettingsCard>
  );
}
