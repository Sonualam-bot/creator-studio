import { Navigate } from 'react-router';
import { PlaceholderScreen } from '@/components/layout';
import { AUTH_METHODS, ROUTES } from '@/config';
import {
  CheckInboxContainer,
  ForgotPasswordContainer,
  PASSWORD_STEP_MODES,
  PasswordContainer,
  RedirectIfAuthenticated,
  RequireAuth,
  RequireAuthIdentifier,
  RequireOnboarded,
  SignInContainer,
  VerifyOtpContainer,
} from '@/features/auth';
import { AvailabilityContainer } from '@/features/availability';
import { BookingsHomeContainer } from '@/features/bookings';
import { ProfileContainer } from '@/features/profile';
import { WebsiteContainer } from '@/features/website';
import {
  AppShellRoute,
  AuthLayoutRoute,
  BookingsLayoutRoute,
  OnboardingLayoutRoute,
  WebsiteLayoutRoute,
} from './layouts';

/** Temporary screens for sections not built yet. Frame codes refer to design/FRAMES.md. */
const placeholder = (title, frameCode) => (
  <PlaceholderScreen title={title} frameCode={frameCode} className="min-h-dvh" />
);

/** Sidebar sections outside the assignment's scope. */
const APP_PLACEHOLDERS = [
  [ROUTES.APP.HOME, 'Home'],
  [ROUTES.APP.MESSAGES, 'Messages'],
  [ROUTES.APP.ANALYTICS, 'Analytics'],
  [ROUTES.APP.BRANDS, 'Brands & Work'],
  [ROUTES.APP.DM_AUTOMATION, 'DM Automation'],
  [ROUTES.APP.SCHEDULING, 'Scheduling Posts'],
  [ROUTES.APP.WALLET, 'Wallet & Earnings'],
  [ROUTES.APP.LEARN, 'Learn & Earn'],
].map(([path, title]) => ({ path, element: placeholder(title) }));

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
        element: <RequireOnboarded />,
        children: [
          {
            element: <WebsiteLayoutRoute />,
            children: [{ path: ROUTES.ONBOARDING.WEBSITE, element: <WebsiteContainer /> }],
          },
          {
            element: <AppShellRoute />,
            children: [
              {
                element: <BookingsLayoutRoute />,
                children: [
                  { path: ROUTES.BOOKINGS.ROOT, element: <BookingsHomeContainer /> },
                  { path: ROUTES.BOOKINGS.AVAILABILITY, element: <AvailabilityContainer /> },
                ],
              },
              {
                path: ROUTES.BOOKINGS.CALLS,
                element: <Navigate to={ROUTES.BOOKINGS.ROOT} replace />,
              },
              { path: ROUTES.BOOKINGS.PAST_CALLS, element: placeholder('Past calls') },
              { path: ROUTES.BOOKINGS.LOBBY, element: placeholder('Call lobby') },
              ...APP_PLACEHOLDERS,
            ],
          },
        ],
      },
    ],
  },

  { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
];
