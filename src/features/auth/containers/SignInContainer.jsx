import { useNavigate } from 'react-router';
import { MailIcon, SmartphoneIcon } from '@/components/icons';
import { TextField } from '@/components/ui';
import { AUTH_CONFIG, AUTH_METHODS, ROUTES } from '@/config';
import { useField } from '@/hooks';
import { validateEmail, validatePhone } from '@/utils/validators';
import { MethodToggle, SignInView, SocialSignInButtons } from '../components';
import { AUTH_COPY, getAuthErrorMessage } from '../copy';
import {
  selectErrorCode,
  selectIdentifier,
  selectIsLoading,
  selectMethod,
  useAuthActions,
  useAuthState,
} from '../state';
import { useProviderSignIn } from './useProviderSignIn';

/**
 * Everything that differs between the email and phone variants of frame 3a lives here, so one
 * container serves both (open/closed: add a method by adding an entry).
 */
const METHOD_CONFIG = Object.freeze({
  [AUTH_METHODS.EMAIL]: Object.freeze({
    label: AUTH_COPY.EMAIL_LABEL,
    placeholder: AUTH_COPY.EMAIL_PLACEHOLDER,
    inputType: 'email',
    autoComplete: 'email',
    validate: validateEmail,
    submitLabel: AUTH_COPY.CONTINUE_WITH_EMAIL,
    operation: 'checkAccount',
    toggle: Object.freeze({
      label: AUTH_COPY.USE_PHONE,
      Icon: SmartphoneIcon,
      to: AUTH_METHODS.PHONE,
    }),
    showSocial: true,
  }),
  [AUTH_METHODS.PHONE]: Object.freeze({
    label: AUTH_COPY.PHONE_LABEL,
    placeholder: AUTH_COPY.PHONE_PLACEHOLDER,
    inputType: 'tel',
    autoComplete: 'tel',
    validate: validatePhone,
    submitLabel: AUTH_COPY.SEND_CODE,
    operation: 'sendOtp',
    toggle: Object.freeze({ label: AUTH_COPY.USE_EMAIL, Icon: MailIcon, to: AUTH_METHODS.EMAIL }),
    showSocial: false,
  }),
});

const METHOD_ROUTES = Object.freeze({
  [AUTH_METHODS.EMAIL]: ROUTES.AUTH.SIGN_IN,
  [AUTH_METHODS.PHONE]: ROUTES.AUTH.SIGN_IN_PHONE,
});

/** Frame 3a: sign in or sign up with email or phone. */
export function SignInContainer({ method }) {
  const config = METHOD_CONFIG[method];
  const navigate = useNavigate();
  const { setMethod, checkAccount, sendOtp, clearRequestError } = useAuthActions();
  const storedMethod = useAuthState(selectMethod);
  const storedIdentifier = useAuthState(selectIdentifier);
  const isSubmitting = useAuthState(selectIsLoading(config.operation));
  const serverErrorCode = useAuthState(selectErrorCode(config.operation));
  const { loadingProvider, signInWith } = useProviderSignIn();

  const field = useField({
    initialValue: storedMethod === method ? storedIdentifier : '',
    validate: config.validate,
  });

  const handleChange = (event) => {
    field.onChange(event);
    if (serverErrorCode) clearRequestError(config.operation);
  };

  const handleSubmit = async () => {
    field.touch();
    if (!field.isValid) return;

    const identifier = field.value.trim();
    if (method === AUTH_METHODS.EMAIL) {
      const result = await checkAccount(identifier);
      if (result.ok)
        navigate(result.data.exists ? ROUTES.AUTH.PASSWORD : ROUTES.AUTH.CREATE_PASSWORD);
    } else {
      const result = await sendOtp(identifier);
      if (result.ok) navigate(ROUTES.AUTH.VERIFY_OTP);
    }
  };

  const handleToggle = () => {
    setMethod(config.toggle.to);
    navigate(METHOD_ROUTES[config.toggle.to]);
  };

  const ToggleIcon = config.toggle.Icon;

  return (
    <SignInView
      title={AUTH_COPY.WELCOME_TITLE}
      subtitle={AUTH_COPY.WELCOME_SUBTITLE}
      form={{
        onSubmit: handleSubmit,
        submitLabel: config.submitLabel,
        canSubmit: field.value.trim() !== '',
        isSubmitting,
      }}
      field={
        <TextField
          label={config.label}
          type={config.inputType}
          autoComplete={config.autoComplete}
          placeholder={config.placeholder}
          value={field.value}
          onChange={handleChange}
          error={getAuthErrorMessage(field.visibleErrorCode ?? serverErrorCode)}
          labelAction={
            <MethodToggle
              label={config.toggle.label}
              icon={<ToggleIcon />}
              onClick={handleToggle}
            />
          }
        />
      }
      alternatives={
        config.showSocial && (
          <SocialSignInButtons
            providers={AUTH_CONFIG.ENABLED_SOCIAL_PROVIDERS}
            labels={AUTH_COPY.PROVIDER_LABELS}
            loadingProvider={loadingProvider}
            onSelect={signInWith}
          />
        )
      }
    />
  );
}
