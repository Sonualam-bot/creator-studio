import { useState } from 'react';
import { ShieldIcon } from '@/components/icons';
import { Note } from '@/components/ui';
import { BOOKINGS_CONFIG, WEEK_DAYS } from '@/config';
import { formatTimeRange, parseTime, suggestNextSlot } from '@/utils/time';
import { AddSlotButton, DayRow, SETTINGS_CARD_SIZES, SettingsCard, TimeChip } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import { selectDraft, useAvailabilityActions, useAvailabilityState } from '../state';
import { CopyHoursContainer } from './CopyHoursContainer';
import { SlotEditorContainer } from './SlotEditorContainer';

const COPY = AVAILABILITY_COPY.WEEKLY;

const SUGGESTION = Object.freeze({
  gap: BOOKINGS_CONFIG.NEW_SLOT_GAP_MINUTES,
  length: BOOKINGS_CONFIG.NEW_SLOT_LENGTH_MINUTES,
  step: BOOKINGS_CONFIG.SLOT_STEP_MINUTES,
  fallback: Object.freeze({
    start: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.start),
    end: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.end),
  }),
});

/** Weekly hours card (C5) with inline editing (C25) and copying (C26). */
export function WeeklyHoursContainer() {
  const { schedule } = useAvailabilityState(selectDraft);
  const { toggleDay } = useAvailabilityActions();
  /** { dayId, index (null when adding), start, end } while a block is being edited */
  const [editing, setEditing] = useState(null);

  const startEditing = (dayId, index) => {
    const { slots } = schedule[dayId];
    const slot = index === null ? suggestNextSlot(slots, SUGGESTION) : slots[index];
    setEditing({ dayId, index, start: slot.start, end: slot.end });
  };
  const stopEditing = () => setEditing(null);

  return (
    <SettingsCard title={COPY.TITLE} description={COPY.BODY} size={SETTINGS_CARD_SIZES.LG}>
      <ul className="mt-4.25">
        {WEEK_DAYS.map((day) => {
          const { enabled, slots } = schedule[day.id];
          return (
            <DayRow
              key={day.id}
              dayLabel={day.label}
              isEnabled={enabled}
              onToggle={() => {
                if (editing?.dayId === day.id) stopEditing();
                toggleDay(day.id);
              }}
              unavailableLabel={COPY.UNAVAILABLE}
              slots={slots.map((slot, index) => {
                const range = formatTimeRange(slot.start, slot.end);
                return (
                  <TimeChip
                    key={`${slot.start}-${slot.end}`}
                    label={range}
                    editLabel={COPY.EDIT(day.label, range)}
                    isEditing={editing?.dayId === day.id && editing.index === index}
                    onClick={() => startEditing(day.id, index)}
                  />
                );
              })}
              addButton={
                editing?.dayId === day.id && editing.index === null ? null : (
                  <AddSlotButton
                    label={COPY.ADD(day.label)}
                    onClick={() => startEditing(day.id, null)}
                  />
                )
              }
              editor={
                editing?.dayId === day.id && (
                  <SlotEditorContainer
                    dayId={day.id}
                    dayLabel={day.label}
                    slots={slots}
                    editing={editing}
                    onChange={setEditing}
                    onDone={stopEditing}
                  />
                )
              }
              copyAction={
                <CopyHoursContainer
                  day={day}
                  slots={slots}
                  isEnabled={enabled}
                  onCopied={stopEditing}
                />
              }
            />
          );
        })}
      </ul>
      <Note icon={<ShieldIcon className="size-3.5" />} className="mt-4.25">
        {COPY.NOTE}
      </Note>
    </SettingsCard>
  );
}
