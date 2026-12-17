import { useCallback, useState } from 'react';
import { ShieldIcon } from '@/components/icons';
import { Note } from '@/components/ui';
import { BOOKINGS_CONFIG, WEEK_DAYS } from '@/config';
import { formatSlots, formatTimeRange, parseTime, suggestNextSlot } from '@/utils/time';
import {
  AddSlotButton,
  CopyHoursPopover,
  DayRow,
  SETTINGS_CARD_SIZES,
  SettingsCard,
  SlotEditor,
  TimeChip,
} from '../components';
import { AVAILABILITY_COPY } from '../copy';
import {
  COPY_TARGET_STATUS,
  selectCopyTargets,
  selectDraft,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';
import {
  clampEnd,
  getEndOptions,
  getStartOptions,
  otherSlots,
  overlapsAny,
} from './availabilityViewModel';

const COPY = AVAILABILITY_COPY.WEEKLY;
const EDITOR_COPY = AVAILABILITY_COPY.SLOT_EDITOR;
const COPY_HOURS = AVAILABILITY_COPY.COPY_HOURS;

const SUGGESTION = Object.freeze({
  gap: BOOKINGS_CONFIG.NEW_SLOT_GAP_MINUTES,
  length: BOOKINGS_CONFIG.NEW_SLOT_LENGTH_MINUTES,
  step: BOOKINGS_CONFIG.SLOT_STEP_MINUTES,
  fallback: Object.freeze({
    start: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.start),
    end: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.end),
  }),
});

const NO_TARGETS = Object.freeze([]);
const selectNoTargets = () => NO_TARGETS;

/** Copy link and popover for one day; targets are computed only while its popover is open. */
function CopyHours({ day, slots, isEnabled, onCopied }) {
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

/** Weekly hours card (C5) with inline editing (C25) and copying (C26). */
export function WeeklyHoursContainer() {
  const { schedule } = useAvailabilityState(selectDraft);
  const { toggleDay, addSlot, updateSlot, removeSlot } = useAvailabilityActions();
  /** { dayId, index (null when adding), start, end } while a block is being edited */
  const [editing, setEditing] = useState(null);

  const startEditing = (dayId, index) => {
    const { slots } = schedule[dayId];
    const slot = index === null ? suggestNextSlot(slots, SUGGESTION) : slots[index];
    setEditing({ dayId, index, start: slot.start, end: slot.end });
  };
  const stopEditing = () => setEditing(null);

  const renderEditor = (dayId, dayLabel) => {
    if (editing?.dayId !== dayId) return null;
    const others = otherSlots(schedule[dayId].slots, editing.index);
    const slot = { start: editing.start, end: editing.end };
    const overlaps = overlapsAny(slot, others);

    const save = () => {
      if (editing.index === null) addSlot({ dayId, slot });
      else updateSlot({ dayId, index: editing.index, slot });
      stopEditing();
    };
    const remove = () => {
      removeSlot({ dayId, index: editing.index });
      stopEditing();
    };

    return (
      <SlotEditor
        copy={EDITOR_COPY}
        groupLabel={EDITOR_COPY.LABEL(dayLabel)}
        start={editing.start}
        end={editing.end}
        startOptions={getStartOptions(others)}
        endOptions={getEndOptions(others, editing.start)}
        onStartChange={(start) =>
          setEditing((current) => ({ ...current, start, end: clampEnd(start, current.end) }))
        }
        onEndChange={(end) => setEditing((current) => ({ ...current, end }))}
        onSave={save}
        onCancel={stopEditing}
        onRemove={editing.index === null ? undefined : remove}
        canSave={!overlaps}
        error={overlaps ? EDITOR_COPY.OVERLAP : undefined}
      />
    );
  };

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
              editor={renderEditor(day.id, day.label)}
              copyAction={
                <CopyHours day={day} slots={slots} isEnabled={enabled} onCopied={stopEditing} />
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
