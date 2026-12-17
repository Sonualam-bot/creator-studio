import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

const OPTIONS = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
];

describe('Select', () => {
  it('returns the option value with its original type', async () => {
    const onChange = vi.fn();
    render(<Select label="Break" value={15} options={OPTIONS} onChange={onChange} />);
    await userEvent.selectOptions(screen.getByLabelText('Break'), '30 min');
    expect(onChange).toHaveBeenCalledWith(30);
  });
});
