import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTES } from '@/config';
import { sessionStore } from '@/features/auth/state/sessionStore';
import { createSeedAvailability } from '@/services/mock/fixtures/availability.fixture';
import { resetMockCalls } from '@/services/calls/calls.mock';
import { mockDb } from '@/services/mock/mockDb';
import { toSessionUser } from '@/services/mock/sessionUser';
import { renderApp } from '@/test/renderApp';
import { CALLS_COPY as COPY } from '../copy';

vi.mock('@/services/mock/simulateRequest', () => ({ simulateRequest: async (fn) => fn() }));

const user = userEvent.setup();
const dialog = () => screen.getByRole('dialog');
const requestCard = (name) => screen.getByRole('listitem', { name });
const upcoming = () => screen.getByRole('region', { name: /Upcoming/ });

/** Signs in a creator whose hours are saved, so Bookings shows the calls dashboard. */
async function renderCalls({ nextCallInMinutes = 135, path = ROUTES.BOOKINGS.ROOT } = {}) {
  resetMockCalls({ nextCallInMinutes });
  const account = mockDb.insertUser({
    id: 'creator-1',
    email: 'aanya@example.com',
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    profileComplete: true,
    availability: createSeedAvailability(),
  });
  sessionStore.save({ token: 'token', user: toSessionUser(account) });
  const view = renderApp(path);
  await screen.findByRole('heading', { name: /Needs your response/ });
  return view;
}

describe('calls dashboard (C1–C50)', () => {
  it('lists requests, upcoming calls and the next call (C1)', async () => {
    await renderCalls();

    const priya = requestCard('Priya Sharma');
    expect(within(priya).getByText('@priya.wellness · First-time booking')).toBeInTheDocument();
    expect(within(priya).getByText('Respond in 22h')).toBeInTheDocument();
    expect(within(priya).getByText(COPY.REQUESTS.CLASH(1))).toBeInTheDocument();
    expect(within(upcoming()).getAllByRole('heading', { level: 3 })).toHaveLength(3);
    expect(screen.getByRole('heading', { name: 'Kabir Singh', level: 2 })).toBeInTheDocument();
    expect(screen.getByText(COPY.NEXT.JOIN_HINT)).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: COPY.NOTIFY.LABEL })).not.toBeInTheDocument();
  });

  it('shows brand requests on the Brands tab', async () => {
    await renderCalls();
    await user.click(screen.getByRole('tab', { name: COPY.TABS.BRANDS }));
    expect(requestCard('Zomato')).toBeInTheDocument();
    expect(screen.queryByRole('listitem', { name: 'Priya Sharma' })).not.toBeInTheDocument();
  });

  it('opens the details panel and accepts from it, declining the clashing request (C23)', async () => {
    await renderCalls();
    await user.click(
      screen.getByRole('button', { name: COPY.REQUESTS.VIEW_DETAILS_LABEL('Priya Sharma') }),
    );

    expect(within(dialog()).getByRole('heading', { name: 'Priya Sharma' })).toBeInTheDocument();
    expect(within(dialog()).getByText('@priya.wellness · Fan since Aug 2026')).toBeInTheDocument();
    await user.click(within(dialog()).getByRole('button', { name: COPY.REQUESTS.ACCEPT }));

    expect(await screen.findByText(/Call booked with Priya/)).toHaveTextContent(
      COPY.TOASTS.SLOT_TAKEN(1).trim(),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(within(upcoming()).getByRole('heading', { name: 'Priya Sharma' })).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: COPY.TABS.BRANDS }));
    expect(screen.getByText(COPY.REQUESTS.EMPTY)).toBeInTheDocument();
  });

  it('declines with a reason and a note, then undoes it (C36, C32)', async () => {
    await renderCalls();
    await user.click(within(requestCard('Priya Sharma')).getByRole('button', { name: 'Decline' }));

    expect(within(dialog()).getByRole('radio', { name: 'I’m not available then' })).toBeChecked();
    await user.click(within(dialog()).getByRole('radio', { name: 'Fully booked this week' }));
    await user.type(within(dialog()).getByRole('textbox', { name: /Message for Priya/ }), 'Sorry!');
    expect(within(dialog()).getByText('6 / 300')).toBeInTheDocument();
    await user.click(within(dialog()).getByRole('button', { name: COPY.DECLINE.CONFIRM }));

    expect(await screen.findByText(COPY.TOASTS.DECLINED('Priya', '₹1,500'))).toBeInTheDocument();
    expect(screen.queryByRole('listitem', { name: 'Priya Sharma' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: COPY.TOASTS.UNDO }));
    expect(await screen.findByRole('listitem', { name: 'Priya Sharma' })).toBeInTheDocument();
  });

  it('cancels a booked call from its menu (C49)', async () => {
    await renderCalls();
    await user.click(screen.getByRole('button', { name: COPY.UPCOMING.MORE('Meera Iyer') }));
    await user.click(screen.getByRole('menuitem', { name: COPY.UPCOMING.MENU.CANCEL }));

    expect(within(dialog()).getByText(COPY.CANCEL.TITLE_ONE('Meera Iyer'))).toBeInTheDocument();
    await user.click(within(dialog()).getByRole('button', { name: COPY.CANCEL.CONFIRM_ONE }));

    expect(await screen.findByText(COPY.TOASTS.CANCELLED(1))).toBeInTheDocument();
    expect(
      within(upcoming()).queryByRole('heading', { name: 'Meera Iyer' }),
    ).not.toBeInTheDocument();
  });

  it('opens the join window, reminds, snoozes and joins (C48, C51)', async () => {
    const { router } = await renderCalls({ nextCallInMinutes: 8 });
    const reminder = screen.getByRole('region', { name: COPY.NOTIFY.LABEL });

    expect(within(reminder).getByText(COPY.NOTIFY.SOON_TITLE('Kabir Singh'))).toBeInTheDocument();
    expect(within(upcoming()).getByText('Starts in 8 min')).toBeInTheDocument();
    await user.click(within(reminder).getByRole('button', { name: COPY.NOTIFY.SNOOZE }));
    expect(screen.queryByRole('region', { name: COPY.NOTIFY.LABEL })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: COPY.NEXT.JOIN }));
    await waitFor(() =>
      expect(router.state.location.pathname).toBe('/bookings/calls/call-kabir/lobby'),
    );
  });

  it('shows a live call and its reminder on other pages (C50, C51b)', async () => {
    await renderCalls({ nextCallInMinutes: -2 });
    expect(within(upcoming()).getByText(COPY.UPCOMING.LIVE)).toBeInTheDocument();
    expect(screen.getByText('Started 2 min ago')).toBeInTheDocument();

    const reminder = screen.getByRole('region', { name: COPY.NOTIFY.LABEL });
    expect(within(reminder).getByText(COPY.NOTIFY.LIVE_TITLE('Kabir Singh'))).toBeInTheDocument();
    await user.click(within(reminder).getByRole('button', { name: COPY.NOTIFY.DISMISS }));
    expect(screen.queryByRole('region', { name: COPY.NOTIFY.LABEL })).not.toBeInTheDocument();
  });
});
