import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RangeCalendar, RANGE_POSITIONS } from '../components';

const day = (n, disabled = false) => ({
  iso: `2026-10-${String(n).padStart(2, '0')}`,
  day: n,
  label: `Oct ${n}`,
  disabled,
  position: RANGE_POSITIONS.NONE,
});

/** A Thursday-first October: three padding cells, then days 1–14; day 9 is disabled. */
const cells = [null, null, null, ...Array.from({ length: 14 }, (_, i) => day(i + 1, i + 1 === 9))];

function renderCalendar(onPick = () => {}) {
  render(
    <RangeCalendar
      monthLabel="October 2026"
      weekdays={['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']}
      cells={cells}
      onPick={onPick}
      onPrevious={() => {}}
      onNext={() => {}}
      canGoPrevious
      previousLabel="Previous month"
      nextLabel="Next month"
    />,
  );
}

describe('RangeCalendar', () => {
  it('lays days out in week rows with one tab stop', () => {
    renderCalendar();
    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(screen.getByRole('button', { name: 'Oct 1' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('button', { name: 'Oct 2' })).toHaveAttribute('tabindex', '-1');
  });

  it('moves by day and week with the arrows, skipping disabled days', async () => {
    const onPick = vi.fn();
    renderCalendar(onPick);
    screen.getByRole('button', { name: 'Oct 1' }).focus();

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: 'Oct 8' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Oct 10' })).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    expect(onPick).toHaveBeenCalledWith('2026-10-10');
  });
});
