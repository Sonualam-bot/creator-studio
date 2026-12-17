import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('reports the new checked state', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Monday" checked={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Monday' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('can hide its label but keeps the name', () => {
    render(<Checkbox label="Sunday" checked hideLabel onChange={() => {}} />);
    expect(screen.getByRole('checkbox', { name: 'Sunday' })).toBeChecked();
  });
});
