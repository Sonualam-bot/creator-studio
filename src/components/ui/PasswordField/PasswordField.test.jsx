import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UI_COPY } from '@/utils/constants';
import { PasswordField } from '.';

describe('PasswordField', () => {
  it('toggles password visibility', async () => {
    render(<PasswordField label="Password" hideLabel />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');

    await userEvent.click(screen.getByRole('button', { name: UI_COPY.SHOW_PASSWORD }));
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: UI_COPY.HIDE_PASSWORD })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
