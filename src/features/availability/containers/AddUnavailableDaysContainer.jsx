import { useState } from 'react';
import { WEEK_DAYS } from '@/config';
import {
  countDays,
  formatLongRange,
  formatMonthYear,
  formatTime,
  formatWeekdayDate,
  todayISO,
} from '@/utils/time';
import { AddUnavailableDaysDialog, RangeCalendar } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import {
  selectBookedCallsIn,
  selectDraft,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';
import {
  buildCalendarCells,
  describeExistingInMonth,
  monthOf,
  isLaterMonth,
  pickRangeDay,
  shiftMonth,
} from './availabilityViewModel';

const COPY = AVAILABILITY_COPY.ADD_DAYS;
const WEEKDAY_HEADERS = WEEK_DAYS.map((day) => day.calendar);
const EMPTY_SELECTION = Object.freeze({ start: null, end: null });

/**
 * Body of the C27 dialog. Mounted only while open, so each opening starts fresh.
 * @param {object} props
 * @param {() => void} props.onClose
 */
function AddUnavailableDaysForm({ onClose }) {
  const today = todayISO();
  const { unavailableDays } = useAvailabilityState(selectDraft);
  const { addUnavailableDays } = useAvailabilityActions();
  const [view, setView] = useState(() => monthOf(today));
  const [selection, setSelection] = useState(EMPTY_SELECTION);
  const [note, setNote] = useState('');

  const range = selection.start
    ? { start: selection.start, end: selection.end ?? selection.start }
    : null;
  const bookedCalls = useAvailabilityState(selectBookedCallsIn(range));

  const cells = buildCalendarCells({ ...view, today, selection, unavailableDays });
  const existing = describeExistingInMonth(
    unavailableDays,
    cells.map((cell) => cell?.iso),
    AVAILABILITY_COPY.UNAVAILABLE.UNTITLED,
    COPY.ALREADY,
  );

  let summary = COPY.PICK_PROMPT;
  if (range) summary = COPY.SUMMARY(formatLongRange(range), countDays(range.start, range.end));
  if (selection.start && !selection.end) summary = `${summary} · ${COPY.PICK_END}`;

  const confirm = () => {
    addUnavailableDays({ ...range, note: note.trim() });
    onClose();
  };

  return (
    <AddUnavailableDaysDialog
      isOpen
      copy={COPY}
      calendar={
        <RangeCalendar
          monthLabel={formatMonthYear(view.year, view.month)}
          weekdays={WEEKDAY_HEADERS}
          cells={cells}
          onPick={(iso) => setSelection((current) => pickRangeDay(current, iso, unavailableDays))}
          onPrevious={() => setView((current) => shiftMonth(current, -1))}
          onNext={() => setView((current) => shiftMonth(current, 1))}
          canGoPrevious={isLaterMonth(view, monthOf(today))}
          previousLabel={COPY.PREVIOUS_MONTH}
          nextLabel={COPY.NEXT_MONTH}
          footnote={existing}
        />
      }
      summary={summary}
      note={note}
      onNoteChange={setNote}
      warning={
        bookedCalls.length
          ? {
              title: COPY.WARNING(bookedCalls.length),
              calls: bookedCalls.map((call) => ({
                id: call.id,
                name: call.name,
                detail: COPY.CALL_DETAIL(
                  formatWeekdayDate(call.date),
                  formatTime(call.start),
                  call.type,
                ),
              })),
            }
          : null
      }
      canConfirm={Boolean(range)}
      onConfirm={confirm}
      onCancel={onClose}
    />
  );
}

/**
 * Frame C27: add unavailable days.
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 */
export function AddUnavailableDaysContainer({ isOpen, onClose }) {
  return isOpen ? <AddUnavailableDaysForm onClose={onClose} /> : null;
}
