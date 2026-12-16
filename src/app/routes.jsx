import { Navigate } from 'react-router';
import { PlaceholderScreen } from '@/components/layout';
import { ROUTES } from '@/config';

/**
 * Route table. Each placeholder is replaced by its feature container as screens are built.
 * Frame codes refer to design/FRAMES.md.
 */
const placeholder = (title, frameCode) => <PlaceholderScreen title={title} frameCode={frameCode} />;

export const routes = [
  { path: ROUTES.HOME, element: <Navigate to={ROUTES.AUTH.SIGN_IN} replace /> },

  { path: ROUTES.AUTH.SIGN_IN, element: placeholder('Sign in or sign up', '3a') },
  { path: ROUTES.AUTH.SIGN_IN_PHONE, element: placeholder('Sign in with phone', '3a (phone)') },
  { path: ROUTES.AUTH.PASSWORD, element: placeholder('Enter password', '3b') },
  { path: ROUTES.AUTH.CREATE_PASSWORD, element: placeholder('Create password', '3c') },
  { path: ROUTES.AUTH.VERIFY_OTP, element: placeholder('Verify OTP', '3e') },
  { path: ROUTES.AUTH.FORGOT_PASSWORD, element: placeholder('Reset password', '3b-r1') },
  { path: ROUTES.AUTH.CHECK_INBOX, element: placeholder('Check your inbox', '3b-r2') },

  { path: ROUTES.ONBOARDING.PROFILE, element: placeholder('Complete your profile', '3f') },
  { path: ROUTES.ONBOARDING.WEBSITE, element: placeholder('Your website', '3g') },

  { path: ROUTES.BOOKINGS.ROOT, element: placeholder('Bookings', 'C0') },
  { path: ROUTES.BOOKINGS.AVAILABILITY, element: placeholder('Availability & pricing', 'C5') },
  { path: ROUTES.BOOKINGS.CALLS, element: placeholder('Calls', 'C1') },

  { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
];
