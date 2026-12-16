import { render, screen } from '@testing-library/react';
import { TextField } from '.';

describe('TextField', () => {
  it('links the label to the input', () => {
    render(<TextField label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('shows a hint described by the input', () => {
    render(<TextField label="Password" hint="Use 8+ characters" />);
    expect(screen.getByLabelText('Password')).toHaveAccessibleDescription('Use 8+ characters');
  });

  it('marks the input invalid and announces the error instead of the hint', () => {
    render(<TextField label="Email" hint="hint" error="Bad email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Bad email');
    expect(screen.getByRole('alert')).toHaveTextContent('Bad email');
    expect(screen.queryByText('hint')).not.toBeInTheDocument();
  });
});
