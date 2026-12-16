import { ROUTES } from '@/config';
import { REQUEST_STATUS } from '@/utils/constants';

export const selectMethod = (state) => state.method;
export const selectIdentifier = (state) => state.identifier;
export const selectAccountExists = (state) => state.accountExists;
export const selectSession = (state) => state.session;
export const selectIsAuthenticated = (state) => Boolean(state.session);

export const selectIsLoading = (operation) => (state) =>
  state.requests[operation].status === REQUEST_STATUS.LOADING;

export const selectErrorCode = (operation) => (state) =>
  state.requests[operation].error?.code ?? null;

/** Where to send a signed-in user: finish the profile first, then bookings. */
export const getPostAuthRoute = (session) =>
  session?.user.profileComplete ? ROUTES.BOOKINGS.ROOT : ROUTES.ONBOARDING.PROFILE;

export const selectPostAuthRoute = (state) => getPostAuthRoute(state.session);
