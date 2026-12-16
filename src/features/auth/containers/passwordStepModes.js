import { validatePassword } from '@/utils/validators';
import { AUTH_COPY } from '../copy';

/**
 * Differences between frame 3b (existing account) and 3c (new account). One container, two configs.
 */
export const PASSWORD_STEP_MODES = Object.freeze({
  SIGN_IN: Object.freeze({
    title: AUTH_COPY.PASSWORD_TITLE,
    subtitle: AUTH_COPY.PASSWORD_SUBTITLE,
    placeholder: AUTH_COPY.PASSWORD_PLACEHOLDER,
    autoComplete: 'current-password',
    submitLabel: AUTH_COPY.LOG_IN,
    operation: 'signIn',
    action: 'signIn',
    validate: undefined,
    hint: undefined,
    showForgotPassword: true,
  }),
  SIGN_UP: Object.freeze({
    title: AUTH_COPY.CREATE_PASSWORD_TITLE,
    subtitle: AUTH_COPY.CREATE_PASSWORD_SUBTITLE,
    placeholder: AUTH_COPY.CREATE_PASSWORD_PLACEHOLDER,
    autoComplete: 'new-password',
    submitLabel: AUTH_COPY.CREATE_ACCOUNT,
    operation: 'signUp',
    action: 'signUp',
    validate: validatePassword,
    hint: AUTH_COPY.PASSWORD_HINT,
    showForgotPassword: false,
  }),
});
