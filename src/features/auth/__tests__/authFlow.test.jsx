import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MOCK_TRIGGERS, ROUTES, SOCIAL_PROVIDERS } from '@/config';
import { renderApp } from '@/test/renderApp';
import { sessionStore } from '../state/sessionStore';
import { AUTH_COPY, AUTH_ERROR_MESSAGES } from '../copy';
import { AUTH_ERRORS } from '@/utils/constants';
import { VALIDATION_ERRORS } from '@/utils/validators';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

const [EXISTING_EMAIL] = MOCK_TRIGGERS.EXISTING_EMAILS;
const PHONE = '+91 98765 43210';
const user = userEvent.setup();

const button = (name) => screen.getByRole('button', { name });
const expectPath = (router, path) =>
  waitFor(() => expect(router.state.location.pathname).toBe(path));
/** Browser Back. Wrapped in act so React renders the previous screen before the test goes on. */
const goBack = (router) => act(() => router.navigate(-1));

async function submitEmail(email) {
  await user.type(screen.getByLabelText(AUTH_COPY.EMAIL_LABEL), email);
  await user.click(button(AUTH_COPY.CONTINUE_WITH_EMAIL));
}

describe('auth flow', () => {
  it('keeps Continue disabled until an email is typed, then validates it (3a)', async () => {
    renderApp(ROUTES.AUTH.SIGN_IN);
    expect(button(AUTH_COPY.CONTINUE_WITH_EMAIL)).toBeDisabled();

    await submitEmail('aanya.kapoor');
    expect(screen.getByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES[VALIDATION_ERRORS.INVALID_EMAIL],
    );
  });

  it('signs an existing user in, showing the incorrect-password error first (3a → 3b)', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await submitEmail(EXISTING_EMAIL);
    await expectPath(router, ROUTES.AUTH.PASSWORD);
    expect(await screen.findByText(EXISTING_EMAIL)).toBeInTheDocument();

    const password = await screen.findByLabelText(AUTH_COPY.PASSWORD_LABEL);
    await user.type(password, 'wrong-password');
    await user.click(button(AUTH_COPY.LOG_IN));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES[AUTH_ERRORS.INCORRECT_PASSWORD],
    );

    await user.clear(password);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await user.type(password, MOCK_TRIGGERS.CORRECT_PASSWORD);
    await user.click(button(AUTH_COPY.LOG_IN));
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);
  });

  it('creates an account only with a strong password (3a → 3c)', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await submitEmail('new.creator@example.com');
    await expectPath(router, ROUTES.AUTH.CREATE_PASSWORD);

    const password = await screen.findByLabelText(AUTH_COPY.PASSWORD_LABEL);
    expect(password).toHaveAccessibleDescription(AUTH_COPY.PASSWORD_HINT);

    await user.type(password, 'weak123');
    await user.tab();
    expect(screen.getByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES[VALIDATION_ERRORS.WEAK_PASSWORD],
    );
    expect(button(AUTH_COPY.CREATE_ACCOUNT)).toBeDisabled();

    await user.clear(password);
    await user.type(password, 'Strong@123');
    await user.click(button(AUTH_COPY.CREATE_ACCOUNT));
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);
  });

  it('verifies a phone number with a one-time code (3a phone → 3e)', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await user.click(button(AUTH_COPY.USE_PHONE));
    await expectPath(router, ROUTES.AUTH.SIGN_IN_PHONE);

    await user.type(await screen.findByLabelText(AUTH_COPY.PHONE_LABEL), PHONE);
    await user.click(button(AUTH_COPY.SEND_CODE));
    await expectPath(router, ROUTES.AUTH.VERIFY_OTP);
    expect(await screen.findByText(AUTH_COPY.OTP_SUBTITLE(PHONE))).toBeInTheDocument();

    await user.keyboard('000000');
    await user.click(button(AUTH_COPY.VERIFY));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES[AUTH_ERRORS.INCORRECT_OTP],
    );

    await user.click(screen.getAllByRole('textbox')[0]);
    await user.paste(MOCK_TRIGGERS.VALID_OTP);
    await user.click(button(AUTH_COPY.VERIFY));
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);
  });

  it('sends a password reset link (3b → recovery-1 → recovery-2)', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await submitEmail(EXISTING_EMAIL);
    await expectPath(router, ROUTES.AUTH.PASSWORD);

    await user.click(await screen.findByRole('button', { name: AUTH_COPY.FORGOT_PASSWORD }));
    await user.click(await screen.findByRole('button', { name: AUTH_COPY.SEND_RESET_LINK }));
    await expectPath(router, ROUTES.AUTH.CHECK_INBOX);
    expect(await screen.findByText(AUTH_COPY.INBOX_SUBTITLE(EXISTING_EMAIL))).toBeInTheDocument();

    await user.click(await screen.findByRole('button', { name: AUTH_COPY.BACK_TO_LOG_IN }));
    await expectPath(router, ROUTES.AUTH.PASSWORD);
  });

  it('sends users without an identifier back to the first step', async () => {
    const { router } = renderApp(ROUTES.AUTH.PASSWORD);
    await expectPath(router, ROUTES.AUTH.SIGN_IN);
  });

  it('keeps signed-out users away from app screens', async () => {
    const { router } = renderApp(ROUTES.BOOKINGS.ROOT);
    await expectPath(router, ROUTES.AUTH.SIGN_IN);
  });

  it('lets a signed-in user with an unfinished profile go Back to sign-in', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await submitEmail(EXISTING_EMAIL);
    await user.type(
      await screen.findByLabelText(AUTH_COPY.PASSWORD_LABEL),
      MOCK_TRIGGERS.CORRECT_PASSWORD,
    );
    await user.click(button(AUTH_COPY.LOG_IN));
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);

    // The password step was replaced by 3f in history, so Back lands on sign-in itself.
    await goBack(router);
    await expectPath(router, ROUTES.AUTH.SIGN_IN);
    expect(await screen.findByLabelText(AUTH_COPY.EMAIL_LABEL)).toBeInTheDocument();
  });

  it('lets users go Back from 3f after Google or Apple and switch to another sign-in method', async () => {
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    const goBackToSignIn = async () => {
      await goBack(router);
      await expectPath(router, ROUTES.AUTH.SIGN_IN);
      await screen.findByLabelText(AUTH_COPY.EMAIL_LABEL);
    };

    await user.click(
      await screen.findByRole('button', {
        name: AUTH_COPY.PROVIDER_LABELS[SOCIAL_PROVIDERS.APPLE],
      }),
    );
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);
    await goBackToSignIn();

    await user.click(
      await screen.findByRole('button', {
        name: AUTH_COPY.PROVIDER_LABELS[SOCIAL_PROVIDERS.GOOGLE],
      }),
    );
    await expectPath(router, ROUTES.ONBOARDING.PROFILE);
    expect(sessionStore.load().user.email).toContain(SOCIAL_PROVIDERS.GOOGLE);
    await goBackToSignIn();

    await submitEmail(EXISTING_EMAIL);
    await expectPath(router, ROUTES.AUTH.PASSWORD);
  });

  it('sends onboarded users past the sign-in screens', async () => {
    sessionStore.save({
      token: 't',
      user: { id: 'u', email: EXISTING_EMAIL, profileComplete: true },
    });
    const { router } = renderApp(ROUTES.AUTH.SIGN_IN);
    await expectPath(router, ROUTES.BOOKINGS.ROOT);
  });
  it.each([ROUTES.BOOKINGS.ROOT, ROUTES.ONBOARDING.WEBSITE])(
    'sends a user with an unfinished profile from %s back to 3f',
    async (path) => {
      sessionStore.save({
        token: 't',
        user: { id: 'u', email: EXISTING_EMAIL, profileComplete: false },
      });
      const { router } = renderApp(path);
      await expectPath(router, ROUTES.ONBOARDING.PROFILE);
    },
  );
});
