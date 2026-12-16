import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { OtpInput } from '.';

const LENGTH = 6;

function ControlledOtp({ onChange = () => {} }) {
  const [code, setCode] = useState('');
  return (
    <OtpInput
      length={LENGTH}
      value={code}
      label="Code"
      onChange={(next) => {
        setCode(next);
        onChange(next);
      }}
    />
  );
}

const cells = () => screen.getAllByRole('textbox');

describe('OtpInput', () => {
  it('renders one cell per digit', () => {
    render(<ControlledOtp />);
    expect(cells()).toHaveLength(LENGTH);
  });

  it('moves focus forward while typing and ignores non-digits', async () => {
    const onChange = vi.fn();
    render(<ControlledOtp onChange={onChange} />);
    await userEvent.click(cells()[0]);
    await userEvent.keyboard('4a8');
    expect(onChange).toHaveBeenLastCalledWith('48');
    expect(cells()[2]).toHaveFocus();
  });

  it('fills every cell from a pasted code', async () => {
    const onChange = vi.fn();
    render(<ControlledOtp onChange={onChange} />);
    await userEvent.click(cells()[0]);
    await userEvent.paste('482916');
    expect(onChange).toHaveBeenLastCalledWith('482916');
  });

  it('clears the previous cell on backspace from an empty cell', async () => {
    const onChange = vi.fn();
    render(<ControlledOtp onChange={onChange} />);
    await userEvent.click(cells()[0]);
    await userEvent.keyboard('12');
    await userEvent.keyboard('{Backspace}');
    expect(onChange).toHaveBeenLastCalledWith('1');
    expect(cells()[1]).toHaveFocus();
  });
});
