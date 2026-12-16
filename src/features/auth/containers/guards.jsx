import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '@/config';
import {
  selectIdentifier,
  selectIsAuthenticated,
  selectPostAuthRoute,
  useAuthState,
} from '../state';

/** Auth steps after 3a need an email/phone; on a fresh reload send the user back to start. */
export function RequireAuthIdentifier() {
  const identifier = useAuthState(selectIdentifier);
  return identifier ? <Outlet /> : <Navigate to={ROUTES.AUTH.SIGN_IN} replace />;
}

/** Signed-in users skip the auth screens. */
export function RedirectIfAuthenticated() {
  const isAuthenticated = useAuthState(selectIsAuthenticated);
  const postAuthRoute = useAuthState(selectPostAuthRoute);
  return isAuthenticated ? <Navigate to={postAuthRoute} replace /> : <Outlet />;
}

/** App screens require a session. */
export function RequireAuth() {
  const isAuthenticated = useAuthState(selectIsAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.AUTH.SIGN_IN} replace />;
}
