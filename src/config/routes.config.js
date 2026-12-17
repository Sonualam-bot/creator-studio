/** Every path in the app. Never write a path string anywhere else. */
export const ROUTES = Object.freeze({
  HOME: '/',
  AUTH: Object.freeze({
    SIGN_IN: '/auth',
    SIGN_IN_PHONE: '/auth/phone',
    PASSWORD: '/auth/password',
    CREATE_PASSWORD: '/auth/create-password',
    VERIFY_OTP: '/auth/verify',
    FORGOT_PASSWORD: '/auth/forgot-password',
    CHECK_INBOX: '/auth/check-inbox',
  }),
  ONBOARDING: Object.freeze({
    PROFILE: '/onboarding/profile',
    WEBSITE: '/onboarding/website',
  }),
  BOOKINGS: Object.freeze({
    ROOT: '/bookings',
    AVAILABILITY: '/bookings/availability',
    CALLS: '/bookings/calls',
    PAST_CALLS: '/bookings/calls/past',
    LOBBY: '/bookings/calls/:callId/lobby',
  }),
  /** App sections in the sidebar that are not built yet; each shows a placeholder. */
  APP: Object.freeze({
    HOME: '/home',
    MESSAGES: '/messages',
    ANALYTICS: '/analytics',
    BRANDS: '/brands',
    DM_AUTOMATION: '/dm-automation',
    SCHEDULING: '/scheduling',
    WALLET: '/wallet',
    LEARN: '/learn',
  }),
});

/** "/bookings/calls/:callId/lobby" → "/bookings/calls/c1/lobby" */
export const toCallLobbyPath = (callId) =>
  ROUTES.BOOKINGS.LOBBY.replace(':callId', encodeURIComponent(callId));
