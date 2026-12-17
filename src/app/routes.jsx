import { Navigate } from 'react-router';
import { AUTH_METHODS, ROUTES } from '@/config';
import {
  CheckInboxContainer,
  ForgotPasswordContainer,
  PASSWORD_STEP_MODES,
  PasswordContainer,
  RedirectIfAuthenticated,
  RequireAuth,
  RequireAuthIdentifier,
  SignedInPlaceholderContainer,
  SignInContainer,
  VerifyOtpContainer,
} from '@/features/auth';
import { ProfileContainer } from '@/features/profile';
import { WebsiteContainer } from '@/features/website';
import { AuthLayoutRoute, OnboardingLayoutRoute, WebsiteLayoutRoute } from './layouts';

/** Temporary screens for flows not built yet. Frame codes refer to design/FRAMES.md. */
const placeholder = (title, frameCode) => (
  <SignedInPlaceholderContainer title={title} frameCode={frameCode} />
);

export const routes = [
  { path: ROUTES.HOME, element: <Navigate to={ROUTES.AUTH.SIGN_IN} replace /> },

  {
    element: <RedirectIfAuthenticated />,
    children: [
      {
        element: <AuthLayoutRoute />,
        children: [
          { path: ROUTES.AUTH.SIGN_IN, element: <SignInContainer method={AUTH_METHODS.EMAIL} /> },
          {
            path: ROUTES.AUTH.SIGN_IN_PHONE,
            element: <SignInContainer method={AUTH_METHODS.PHONE} />,
          },
          {
            element: <RequireAuthIdentifier />,
            children: [
              {
                path: ROUTES.AUTH.PASSWORD,
                element: <PasswordContainer mode={PASSWORD_STEP_MODES.SIGN_IN} />,
              },
              {
                path: ROUTES.AUTH.CREATE_PASSWORD,
                element: <PasswordContainer mode={PASSWORD_STEP_MODES.SIGN_UP} />,
              },
              { path: ROUTES.AUTH.VERIFY_OTP, element: <VerifyOtpContainer /> },
              { path: ROUTES.AUTH.FORGOT_PASSWORD, element: <ForgotPasswordContainer /> },
              { path: ROUTES.AUTH.CHECK_INBOX, element: <CheckInboxContainer /> },
            ],
          },
        ],
      },
    ],
  },

  {
    element: <RequireAuth />,
    children: [
      {
        element: <OnboardingLayoutRoute />,
        children: [{ path: ROUTES.ONBOARDING.PROFILE, element: <ProfileContainer /> }],
      },
      {
        element: <WebsiteLayoutRoute />,
        children: [{ path: ROUTES.ONBOARDING.WEBSITE, element: <WebsiteContainer /> }],
      },
      { path: ROUTES.BOOKINGS.ROOT, element: placeholder('Bookings', 'C0') },
      { path: ROUTES.BOOKINGS.AVAILABILITY, element: placeholder('Availability & pricing', 'C5') },
      { path: ROUTES.BOOKINGS.CALLS, element: placeholder('Calls', 'C1') },
    ],
  },

  { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
];
