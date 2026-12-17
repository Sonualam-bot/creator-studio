import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { RadioGroup } from './RadioGroup';

const OPTIONS = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
  { id: 'c', label: 'Gamma' },
];

function Harness({ onChange }) {
  const [value, setValue] = useState('a');
  return (
    <RadioGroup
      legend="Pick one"
      name="pick"
      options={OPTIONS}
      value={value}
      onChange={(id) => {
        setValue(id);
        onChange(id);
      }}
      renderOption={(option) => <span>{option.label}</span>}
    />
  );
}

describe('RadioGroup', () => {
  it('labels the group and its options, with the current value checked', () => {
    render(<Harness onChange={() => {}} />);
    expect(screen.getByRole('group', { name: 'Pick one' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Alpha' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Beta' })).not.toBeChecked();
  });

  it('changes the selection by click and by arrow key', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);

    await user.click(screen.getByText('Gamma'));
    expect(onChange).toHaveBeenLastCalledWith('c');

    await user.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('b');
    expect(screen.getByRole('radio', { name: 'Beta' })).toBeChecked();
  });
});
