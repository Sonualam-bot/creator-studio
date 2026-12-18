import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTES } from '@/config';
import { sessionStore } from '@/features/auth/state/sessionStore';
import { mockDb } from '@/services/mock/mockDb';
import { toSessionUser } from '@/services/mock/sessionUser';
import { BOOKINGS_HOME_COPY } from '@/features/bookings/copy';
import { renderApp } from '@/test/renderApp';
import { AVAILABILITY_COPY as COPY } from '../copy';

/**
 * Controls the mock backend: fail requests, hold the next one until released, or answer a tick
 * later (like the real latency) so the loading state renders. `count` tallies requests.
 */
const request = vi.hoisted(() => ({ fail: false, hold: null, delay: false, count: 0 }));

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => {
    request.count += 1;
    if (request.delay) await new Promise((resolve) => setTimeout(resolve));
    if (request.hold) {
      const hold = request.hold;
      request.hold = null;
      await hold;
    }
    if (request.fail) throw new Error('offline');
    return resolver();
  },
}));

const user = userEvent.setup();
/** Long enough for a retry loop to fire several times if the loader had one. */
const LOOP_WAIT_MS = 50;
const expectPath = (router, path) =>
  waitFor(() => expect(router.state.location.pathname).toBe(path));
const saveButton = () => screen.getByRole('button', { name: COPY.SAVE });
const dialog = () => screen.getByRole('dialog');

async function renderAvailability(path = ROUTES.BOOKINGS.AVAILABILITY) {
  const account = mockDb.insertUser({
    id: 'creator-1',
    email: 'aanya@example.com',
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    profileComplete: true,
  });
  sessionStore.save({ token: 'token', user: toSessionUser(account) });
  const view = renderApp(path);
  await screen.findByRole('heading', {
    name: path === ROUTES.BOOKINGS.ROOT ? 'Bookings' : COPY.TITLE,
  });
  return view;
}

/** Turns Sunday on: the quickest change that makes the page dirty. */
const changeHours = () => user.click(screen.getByRole('checkbox', { name: 'Sunday' }));

describe('bookings home (C0)', () => {
  afterEach(() => {
    request.fail = false;
    request.delay = false;
  });

  it('waits for Try again after a failed load instead of retrying on its own', async () => {
    request.fail = true;
    request.delay = true;
    mockDb.insertUser({ id: 'creator-1', email: 'aanya@example.com', profileComplete: true });
    sessionStore.save({
      token: 'token',
      user: { id: 'creator-1', email: 'aanya@example.com', profileComplete: true },
    });
    renderApp(ROUTES.BOOKINGS.ROOT);

    const retry = await screen.findByRole('button', { name: BOOKINGS_HOME_COPY.RETRY });
    const requestsAfterFailure = request.count;
    await act(() => new Promise((resolve) => setTimeout(resolve, LOOP_WAIT_MS)));
    expect(request.count).toBe(requestsAfterFailure);

    request.fail = false;
    await user.click(retry);
    expect(await screen.findByRole('meter', { name: '0 of 2 done' })).toBeInTheDocument();
  });

  it('shows the checklist and opens availability', async () => {
    const { router } = await renderAvailability(ROUTES.BOOKINGS.ROOT);

    expect(await screen.findByRole('meter', { name: '0 of 2 done' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Bookings' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('button', { name: 'Set up bookings' }));
    await expectPath(router, ROUTES.BOOKINGS.AVAILABILITY);
  });
});

describe('availability (C5–C42)', () => {
  afterEach(() => {
    request.fail = false;
  });

  it('adds hours inline, saves them, and shows the toast (C25, C40)', async () => {
    const { router } = await renderAvailability();
    expect(saveButton()).toBeDisabled();

    await user.click(screen.getByRole('button', { name: COPY.WEEKLY.ADD('Monday') }));
    const editor = screen.getByRole('group', { name: COPY.SLOT_EDITOR.LABEL('Monday') });
    expect(within(editor).getByRole('button', { name: /Start time: 7:00 PM/ })).toBeInTheDocument();

    await user.click(within(editor).getByRole('button', { name: /End time/ }));
    const list = screen.getByRole('listbox', { name: COPY.SLOT_EDITOR.END });
    await user.click(within(list).getByRole('option', { name: '10:00 PM' }));
    await user.click(screen.getByRole('button', { name: COPY.SLOT_EDITOR.SAVE }));

    expect(
      screen.getByRole('button', { name: COPY.WEEKLY.EDIT('Monday', '7:00 – 10:00 PM') }),
    ).toBeInTheDocument();
    await user.click(saveButton());

    expect(await screen.findByText(COPY.SAVED_TOAST)).toBeInTheDocument();
    expect(saveButton()).toBeDisabled();

    await user.click(screen.getByRole('link', { name: COPY.BACK_LABEL }));
    await expectPath(router, ROUTES.BOOKINGS.ROOT);
    // With hours saved, Bookings shows the calls dashboard (C1) instead of the checklist (C0).
    expect(await screen.findByRole('heading', { name: /Needs your response/ })).toBeInTheDocument();
    expect(screen.queryByRole('meter')).not.toBeInTheDocument();
  });

  it('greys out times already in use and moves through the list by keyboard', async () => {
    await renderAvailability();
    await user.click(screen.getByRole('button', { name: COPY.WEEKLY.ADD('Monday') }));
    await user.click(screen.getByRole('button', { name: /Start time/ }));

    const list = screen.getByRole('listbox', { name: COPY.SLOT_EDITOR.START });
    expect(within(list).getByRole('option', { name: /6:00 PM/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    );

    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start time: 7:30 PM/ })).toHaveFocus();
  });

  it('copies a day to the work days picked for it (C26)', async () => {
    await renderAvailability();

    await user.click(screen.getByRole('button', { name: COPY.WEEKLY.COPY_LABEL('Monday') }));
    expect(within(dialog()).getByRole('checkbox', { name: 'Tuesday' })).toBeChecked();
    expect(within(dialog()).getByRole('checkbox', { name: 'Saturday' })).not.toBeChecked();
    expect(within(dialog()).getByText(COPY.COPY_HOURS.TURNS_ON)).toBeInTheDocument();

    await user.click(within(dialog()).getByRole('button', { name: 'Copy to 4 days' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: COPY.WEEKLY.EDIT('Friday', '3:00 – 6:00 PM') }),
    ).toBeInTheDocument();
    expect(saveButton()).toBeEnabled();
  });

  it('returns focus to Copy when the popover is closed with Escape', async () => {
    await renderAvailability();
    const trigger = screen.getByRole('button', { name: COPY.WEEKLY.COPY_LABEL('Monday') });
    await user.click(trigger);
    expect(within(dialog()).getByRole('checkbox', { name: 'Tuesday' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('adds unavailable days from the calendar (C27)', async () => {
    await renderAvailability();
    await user.click(screen.getByRole('button', { name: COPY.UNAVAILABLE.ADD }));

    const picker = within(dialog()).getByRole('grid');
    const days = within(picker)
      .getAllByRole('button')
      .filter((day) => !day.disabled);
    await user.click(days[0]);
    await user.click(days[1]);
    expect(within(dialog()).getByText(/2 days unavailable/)).toBeInTheDocument();

    await user.type(within(dialog()).getByLabelText(COPY.ADD_DAYS.NOTE_LABEL), 'Goa shoot');
    await user.click(within(dialog()).getByRole('button', { name: COPY.ADD_DAYS.CONFIRM }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Goa shoot')).toBeInTheDocument();
    expect(saveButton()).toBeEnabled();
  });

  it('asks before leaving with unsaved changes, and can discard them (C41)', async () => {
    const { router } = await renderAvailability();
    await changeHours();

    await user.click(screen.getByRole('link', { name: COPY.BACK_LABEL }));
    expect(
      within(dialog()).getByText(COPY.LEAVE.BODY(COPY.SECTIONS.weeklyHours)),
    ).toBeInTheDocument();

    await user.click(within(dialog()).getByRole('button', { name: COPY.LEAVE.STAY }));
    expect(router.state.location.pathname).toBe(ROUTES.BOOKINGS.AVAILABILITY);

    await user.click(screen.getByRole('link', { name: 'Messages' }));
    await user.click(within(dialog()).getByRole('button', { name: COPY.LEAVE.DISCARD }));
    await expectPath(router, ROUTES.APP.MESSAGES);

    await act(() => router.navigate(ROUTES.BOOKINGS.AVAILABILITY));
    expect(await screen.findByRole('checkbox', { name: 'Sunday' })).not.toBeChecked();
  });

  it('stays on the page when saving before leaving fails', async () => {
    const { router } = await renderAvailability();
    await changeHours();
    await user.click(screen.getByRole('link', { name: COPY.BACK_LABEL }));

    request.fail = true;
    await user.click(within(dialog()).getByRole('button', { name: COPY.LEAVE.SAVE }));

    expect(await within(dialog()).findByRole('alert')).toHaveTextContent(COPY.SAVE_ERROR);
    expect(router.state.location.pathname).toBe(ROUTES.BOOKINGS.AVAILABILITY);

    request.fail = false;
    await user.click(within(dialog()).getByRole('button', { name: COPY.LEAVE.SAVE }));
    await expectPath(router, ROUTES.BOOKINGS.ROOT);
  });

  it('asks to save before switching to Pricing (C42)', async () => {
    await renderAvailability();
    await user.selectOptions(screen.getByLabelText(COPY.TIMEZONE), 'Europe/London');

    await user.click(screen.getByRole('tab', { name: COPY.TABS.PRICING }));
    expect(
      within(dialog()).getByText(COPY.SWITCH_TAB.BODY(COPY.SECTIONS.timezone)),
    ).toBeInTheDocument();

    await user.click(within(dialog()).getByRole('button', { name: COPY.SWITCH_TAB.SAVE }));

    expect(await screen.findByRole('tab', { name: COPY.TABS.PRICING })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: COPY.PRICING.TITLE })).toBeInTheDocument();
    expect(screen.getByText(COPY.SAVED_TOAST)).toBeInTheDocument();
  });

  it('switches tabs freely when nothing changed', async () => {
    await renderAvailability();
    screen.getByRole('tab', { name: COPY.TABS.AVAILABILITY }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: COPY.TABS.PRICING })).toHaveFocus();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('leaving during a save', () => {
  it('holds the navigation until the save finishes, then lets it through', async () => {
    const { router } = await renderAvailability();
    await changeHours();
    let release;
    request.hold = new Promise((resolve) => {
      release = resolve;
    });

    await user.click(saveButton());
    await user.click(screen.getByRole('link', { name: 'Messages' }));
    expect(router.state.location.pathname).toBe(ROUTES.BOOKINGS.AVAILABILITY);

    await act(async () => release());
    await expectPath(router, ROUTES.APP.MESSAGES);
  });
});
