import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UnsavedChangesDialog } from './UnsavedChangesDialog';

const COPY = { TITLE: 'Unsaved changes', DISCARD: 'Discard', SAVE: 'Save', STAY: 'Stay' };

const renderDialog = (props) => {
  const handlers = { onDiscard: vi.fn(), onSave: vi.fn(), onStay: vi.fn() };
  render(<UnsavedChangesDialog isOpen copy={COPY} body="Save first?" {...handlers} {...props} />);
  return handlers;
};

describe('UnsavedChangesDialog', () => {
  it('stays on the page with the Stay button or Escape', async () => {
    const user = userEvent.setup();
    const { onStay } = renderDialog();

    await user.click(screen.getByRole('button', { name: COPY.STAY }));
    await user.keyboard('{Escape}');

    expect(onStay).toHaveBeenCalledTimes(2);
  });

  it('ignores Stay and Escape while saving, so the finished save is not undone', async () => {
    const user = userEvent.setup();
    const { onStay } = renderDialog({ isSaving: true });

    expect(screen.getByRole('button', { name: COPY.STAY })).toBeDisabled();
    await user.keyboard('{Escape}');

    expect(onStay).not.toHaveBeenCalled();
  });
});
