import { ROUTES } from '@/config';
import { getRequestErrorCode, isRequestLoading } from '@/utils/state';

export const selectMethod = (state) => state.method;
export const selectIdentifier = (state) => state.identifier;
export const selectAccountExists = (state) => state.accountExists;
export const selectSession = (state) => state.session;
export const selectSessionUser = (state) => state.session?.user ?? null;

/** Empty user for the moment between sign-out and the redirect, so screens never read null. */
const SIGNED_OUT_USER = Object.freeze({
  id: null,
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  avatarUrl: null,
});

/** The signed-in user, or an empty placeholder while signing out. */
export const selectSessionUserOrPlaceholder = (state) => state.session?.user ?? SIGNED_OUT_USER;
export const selectIsAuthenticated = (state) => Boolean(state.session);

/** Signed in with a completed profile. Until then the user is still in the sign-up journey. */
export const selectIsOnboarded = (state) => Boolean(state.session?.user.profileComplete);

export const selectIsLoading = (operation) => (state) =>
  isRequestLoading(state.requests, operation);

export const selectErrorCode = (operation) => (state) =>
  getRequestErrorCode(state.requests, operation);

/** Where to send a signed-in user: finish the profile first, then bookings. */
export const getPostAuthRoute = (session) =>
  session?.user.profileComplete ? ROUTES.BOOKINGS.ROOT : ROUTES.ONBOARDING.PROFILE;

export const selectPostAuthRoute = (state) => getPostAuthRoute(state.session);
