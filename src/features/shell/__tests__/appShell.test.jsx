import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTES } from '@/config';
import { sessionStore } from '@/features/auth/state/sessionStore';
import { mockDb } from '@/services/mock/mockDb';
import { toSessionUser } from '@/services/mock/sessionUser';
import { renderApp } from '@/test/renderApp';
import { SHELL_COPY } from '../copy';
import { getActiveNavItemId } from '../containers/shellViewModel';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

const user = userEvent.setup();

function renderSignedIn(path) {
  const account = mockDb.insertUser({
    id: 'creator-1',
    email: 'karina@example.com',
    firstName: 'Karina',
    lastName: 'Dang',
    username: 'karina',
    profileComplete: true,
  });
  sessionStore.save({ token: 'token', user: toSessionUser(account) });
  return renderApp(path);
}

describe('app shell', () => {
  it('shows the creator, their website and the brand request badge', async () => {
    renderSignedIn(ROUTES.APP.HOME);

    expect(screen.getByText('Karina Dang')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /creators\.app\/karina/ })).toBeInTheDocument();
    expect(await screen.findByText(SHELL_COPY.BADGE_LABEL(3))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('navigates from the sidebar without a page load', async () => {
    const { router } = renderSignedIn(ROUTES.APP.HOME);
    await user.click(screen.getByRole('link', { name: 'Bookings' }));
    await waitFor(() => expect(router.state.location.pathname).toBe(ROUTES.BOOKINGS.ROOT));
  });

  it('signs out from the account menu', async () => {
    const { router } = renderSignedIn(ROUTES.APP.HOME);

    const account = screen.getByRole('button', { name: /Karina Dang/ });
    await user.click(account);
    expect(screen.getByRole('button', { name: SHELL_COPY.SIGN_OUT })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('button', { name: SHELL_COPY.SIGN_OUT })).not.toBeInTheDocument();
    expect(account).toHaveFocus();

    await user.click(account);
    await user.click(screen.getByRole('button', { name: SHELL_COPY.SIGN_OUT }));
    await waitFor(() => expect(router.state.location.pathname).toBe(ROUTES.AUTH.SIGN_IN));
  });
});

describe('getActiveNavItemId', () => {
  it('matches nested routes to their section', () => {
    expect(getActiveNavItemId(ROUTES.BOOKINGS.AVAILABILITY)).toBe('bookings');
    expect(getActiveNavItemId('/unknown')).toBeNull();
  });
});
