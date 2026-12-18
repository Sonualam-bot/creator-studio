import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '@/config';
import {
  selectIdentifier,
  selectIsAuthenticated,
  selectIsOnboarded,
  selectPostAuthRoute,
  useAuthState,
} from '../state';

/** Auth steps after 3a need an email/phone; on a fresh reload send the user back to start. */
export function RequireAuthIdentifier() {
  const identifier = useAuthState(selectIdentifier);
  return identifier ? <Outlet /> : <Navigate to={ROUTES.AUTH.SIGN_IN} replace />;
}

/**
 * Onboarded users skip the auth screens. Users who signed in but haven't completed their profile
 * can still reach them, so the browser Back button from 3f returns to sign-in (and they can switch
 * accounts); signing in again replaces the session.
 */
export function RedirectIfAuthenticated() {
  const isOnboarded = useAuthState(selectIsOnboarded);
  const postAuthRoute = useAuthState(selectPostAuthRoute);
  return isOnboarded ? <Navigate to={postAuthRoute} replace /> : <Outlet />;
}

/** App screens require a session. */
export function RequireAuth() {
  const isAuthenticated = useAuthState(selectIsAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.AUTH.SIGN_IN} replace />;
}

/** The website step and app screens need a completed profile (3f); typing a URL can't skip it. */
export function RequireOnboarded() {
  const isOnboarded = useAuthState(selectIsOnboarded);
  return isOnboarded ? <Outlet /> : <Navigate to={ROUTES.ONBOARDING.PROFILE} replace />;
}
