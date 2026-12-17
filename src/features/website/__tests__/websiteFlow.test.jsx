import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTES, SITE_COLORS, SITE_FONTS } from '@/config';
import { sessionStore } from '@/features/auth/state/sessionStore';
import { mockDb } from '@/services/mock/mockDb';
import { toSessionUser } from '@/services/mock/sessionUser';
import { renderApp } from '@/test/renderApp';
import { WEBSITE_COPY } from '../copy';
import { loadSiteFonts } from '../siteFonts';

/** Controls the mock backend: fail the next request, or hold it until `release()` is called. */
const request = vi.hoisted(() => ({ fail: false, hold: null }));

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => {
    if (request.hold) await request.hold;
    if (request.fail) throw new Error('offline');
    return resolver();
  },
}));

vi.mock('../siteFonts', () => ({ loadSiteFonts: vi.fn() }));

const user = userEvent.setup();
const expectPath = (router, path) =>
  waitFor(() => expect(router.state.location.pathname).toBe(path));
const preview = () => screen.getByRole('img', { name: WEBSITE_COPY.PREVIEW_LABEL });
const themedRoot = () => preview().firstElementChild;

function renderAsOnboardedCreator() {
  const account = mockDb.insertUser({
    id: 'creator-1',
    email: 'aanya@example.com',
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    profileComplete: true,
  });
  sessionStore.save({ token: 'token', user: toSessionUser(account) });
  return renderApp(ROUTES.ONBOARDING.WEBSITE);
}

describe('website setup (3g)', () => {
  afterEach(() => {
    request.fail = false;
    request.hold = null;
    vi.clearAllMocks();
  });

  it("previews the creator's own site with the default theme", () => {
    renderAsOnboardedCreator();

    expect(screen.getByRole('heading', { name: WEBSITE_COPY.TITLE })).toBeInTheDocument();
    expect(screen.getByText(WEBSITE_COPY.SITE_URL('aanya'))).toBeInTheDocument();
    expect(screen.getByText('Aanya Kapoor')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Purple' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Geist' })).toBeChecked();
    expect(themedRoot()).toHaveAttribute('data-site-color', SITE_COLORS.PURPLE);
    expect(themedRoot()).toHaveAttribute('inert');
    expect(loadSiteFonts).toHaveBeenCalledTimes(1);
  });

  it('restyles the preview as the creator picks a colour and font', async () => {
    renderAsOnboardedCreator();

    await user.click(screen.getByRole('radio', { name: 'Orange' }));
    await user.click(screen.getByRole('radio', { name: 'Urbanist' }));

    expect(screen.getByRole('radio', { name: 'Orange' })).toBeChecked();
    expect(themedRoot()).toHaveAttribute('data-site-color', SITE_COLORS.ORANGE);
    expect(themedRoot()).toHaveAttribute('data-site-font', SITE_FONTS.URBANIST);
  });

  it('saves the picked theme, then opens the dashboard', async () => {
    const { router } = renderAsOnboardedCreator();

    await user.click(screen.getByRole('radio', { name: 'Charcoal' }));
    await user.click(screen.getByRole('radio', { name: 'DM Sans' }));
    await user.click(screen.getByRole('button', { name: WEBSITE_COPY.COMPLETE }));

    await expectPath(router, ROUTES.BOOKINGS.ROOT);
    expect(mockDb.findUserBy('id', 'creator-1').siteTheme).toEqual({
      color: SITE_COLORS.CHARCOAL,
      font: SITE_FONTS.DM_SANS,
    });
  });

  it('disables both actions while the theme is saving', async () => {
    const { router } = renderAsOnboardedCreator();
    let release;
    request.hold = new Promise((resolve) => {
      release = resolve;
    });

    await user.click(screen.getByRole('button', { name: WEBSITE_COPY.COMPLETE }));

    // The spinner adds "Loading" to the button's name while it saves.
    expect(screen.getByRole('button', { name: new RegExp(WEBSITE_COPY.COMPLETE) })).toBeDisabled();
    expect(screen.getByRole('button', { name: WEBSITE_COPY.SKIP })).toBeDisabled();
    release();
    await expectPath(router, ROUTES.BOOKINGS.ROOT);
  });

  it('shows an error and stays on the page when saving fails', async () => {
    const { router } = renderAsOnboardedCreator();
    request.fail = true;

    await user.click(screen.getByRole('button', { name: WEBSITE_COPY.COMPLETE }));

    expect(await screen.findByRole('alert')).toHaveTextContent(WEBSITE_COPY.SAVE_ERROR);
    expect(screen.getByRole('button', { name: WEBSITE_COPY.COMPLETE })).toHaveAccessibleDescription(
      WEBSITE_COPY.SAVE_ERROR,
    );
    expect(router.state.location.pathname).toBe(ROUTES.ONBOARDING.WEBSITE);
  });

  it('skips to the dashboard without saving', async () => {
    const { router } = renderAsOnboardedCreator();

    await user.click(screen.getByRole('button', { name: WEBSITE_COPY.SKIP }));

    await expectPath(router, ROUTES.BOOKINGS.ROOT);
    expect(mockDb.findUserBy('id', 'creator-1').siteTheme).toBeUndefined();
  });
});
