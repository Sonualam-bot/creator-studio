import { SlotEditor } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import { useAvailabilityActions } from '../state';
import {
  clampEnd,
  getEndOptions,
  getStartOptions,
  otherSlots,
  overlapsAny,
} from './availabilityViewModel';

const COPY = AVAILABILITY_COPY.SLOT_EDITOR;

/**
 * Inline editor for adding or changing one block of hours (C25).
 * @param {object} props
 * @param {string} props.dayId
 * @param {string} props.dayLabel
 * @param {Array<{ start: number, end: number }>} props.slots  the day's saved blocks
 * @param {{ index: number|null, start: number, end: number }} props.editing  index null = adding
 * @param {(update: (editing: object) => object) => void} props.onChange
 * @param {() => void} props.onDone
 */
export function SlotEditorContainer({ dayId, dayLabel, slots, editing, onChange, onDone }) {
  const { addSlot, updateSlot, removeSlot } = useAvailabilityActions();
  const others = otherSlots(slots, editing.index);
  const slot = { start: editing.start, end: editing.end };
  const overlaps = overlapsAny(slot, others);
  const isNew = editing.index === null;

  const save = () => {
    if (isNew) addSlot({ dayId, slot });
    else updateSlot({ dayId, index: editing.index, slot });
    onDone();
  };
  const remove = () => {
    removeSlot({ dayId, index: editing.index });
    onDone();
  };

  return (
    <SlotEditor
      copy={COPY}
      groupLabel={COPY.LABEL(dayLabel)}
      start={editing.start}
      end={editing.end}
      startOptions={getStartOptions(others)}
      endOptions={getEndOptions(others, editing.start)}
      onStartChange={(start) =>
        onChange((current) => ({ ...current, start, end: clampEnd(start, current.end) }))
      }
      onEndChange={(end) => onChange((current) => ({ ...current, end }))}
      onSave={save}
      onCancel={onDone}
      onRemove={isNew ? undefined : remove}
      canSave={!overlaps}
      error={overlaps ? COPY.OVERLAP : undefined}
    />
  );
}
