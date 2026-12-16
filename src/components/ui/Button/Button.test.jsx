import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, BUTTON_VARIANTS } from '.';

describe('Button', () => {
  it('defaults to a non-submitting primary button', () => {
    render(<Button>Go</Button>);
    const button = screen.getByRole('button', { name: 'Go' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.className).toContain('bg-primary');
  });

  it('applies the requested variant', () => {
    render(<Button variant={BUTTON_VARIANTS.SECONDARY}>Go</Button>);
    expect(screen.getByRole('button').className).toContain('bg-surface-muted');
  });

  it('is disabled and busy while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        Go
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
