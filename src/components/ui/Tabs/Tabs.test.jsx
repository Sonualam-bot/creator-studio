import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Tabs } from './Tabs';

const TABS = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two' },
];

function Harness() {
  const [active, setActive] = useState('one');
  return <Tabs label="Settings" idPrefix="t" tabs={TABS} activeId={active} onSelect={setActive} />;
}

describe('Tabs', () => {
  it('moves selection and focus with the arrow keys, wrapping around', async () => {
    render(<Harness />);
    screen.getByRole('tab', { name: 'One' }).focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus();
  });

  it('jumps to the last and first tab with End and Home', async () => {
    render(<Harness />);
    screen.getByRole('tab', { name: 'One' }).focus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  });

  it('keeps only the active tab in the tab order', () => {
    render(<Harness />);
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('tabindex', '-1');
  });
});
