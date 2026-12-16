import { useNavigate } from 'react-router';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS, PasswordField } from '@/components/ui';
import { ROUTES } from '@/config';
import { useField } from '@/hooks';
import { AuthForm, AuthStepLayout, IdentifierChip, StepHeader } from '../components';
import { AUTH_COPY, getAuthErrorMessage } from '../copy';
import {
  getPostAuthRoute,
  selectErrorCode,
  selectIdentifier,
  selectIsLoading,
  useAuthActions,
  useAuthState,
} from '../state';

/** Frames 3b and 3c: enter or create a password for the email from 3a. */
export function PasswordContainer({ mode }) {
  const navigate = useNavigate();
  const actions = useAuthActions();
  const identifier = useAuthState(selectIdentifier);
  const isSubmitting = useAuthState(selectIsLoading(mode.operation));
  const serverErrorCode = useAuthState(selectErrorCode(mode.operation));
  const password = useField({ validate: mode.validate });

  const handleChange = (event) => {
    password.onChange(event);
    if (serverErrorCode) actions.clearRequestError(mode.operation);
  };

  const handleSubmit = async () => {
    const result = await actions[mode.action](password.value);
    if (result.ok) navigate(getPostAuthRoute(result.data), { replace: true });
  };

  const backToStart = () => navigate(ROUTES.AUTH.SIGN_IN);

  return (
    <AuthStepLayout
      backLabel={AUTH_COPY.BACK}
      onBack={backToStart}
      identifier={
        <IdentifierChip value={identifier} editLabel={AUTH_COPY.EDIT} onEdit={backToStart} />
      }
      header={<StepHeader title={mode.title} description={mode.subtitle} />}
    >
      <AuthForm
        onSubmit={handleSubmit}
        submitLabel={mode.submitLabel}
        canSubmit={password.value !== '' && password.isValid}
        isSubmitting={isSubmitting}
      >
        <div className="flex flex-col gap-3">
          <PasswordField
            label={AUTH_COPY.PASSWORD_LABEL}
            hideLabel
            autoFocus
            autoComplete={mode.autoComplete}
            placeholder={mode.placeholder}
            value={password.value}
            onChange={handleChange}
            onBlur={password.onBlur}
            hint={mode.hint}
            error={getAuthErrorMessage(password.visibleErrorCode ?? serverErrorCode)}
          />
          {mode.showForgotPassword && (
            <Button
              variant={BUTTON_VARIANTS.LINK}
              size={BUTTON_SIZES.INLINE}
              className="self-end"
              onClick={() => navigate(ROUTES.AUTH.FORGOT_PASSWORD)}
            >
              {AUTH_COPY.FORGOT_PASSWORD}
            </Button>
          )}
        </div>
      </AuthForm>
    </AuthStepLayout>
  );
}
