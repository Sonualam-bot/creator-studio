import { useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { FIELD_MESSAGE_TONES, FieldMessage, OtpInput } from '@/components/ui';
import { AUTH_CONFIG, ROUTES } from '@/config';
import { useCountdown } from '@/hooks';
import { formatCountdown } from '@/utils/formatters';
import { validateCode } from '@/utils/validators';
import { AuthForm, AuthStepLayout, ResendPrompt, StepHeader } from '../components';
import { AUTH_COPY, getAuthErrorMessage } from '../copy';
import {
  getPostAuthRoute,
  selectErrorCode,
  selectIdentifier,
  selectIsLoading,
  useAuthActions,
  useAuthState,
} from '../state';

const { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } = AUTH_CONFIG;

/** Frame 3e: enter the one-time code sent to the phone number. */
export function VerifyOtpContainer() {
  const navigate = useNavigate();
  const messageId = useId();
  const { verifyOtp, sendOtp, clearRequestError } = useAuthActions();
  const phone = useAuthState(selectIdentifier);
  const isVerifying = useAuthState(selectIsLoading('verifyOtp'));
  const isResending = useAuthState(selectIsLoading('sendOtp'));
  const errorCode = useAuthState(selectErrorCode('verifyOtp'));
  const [code, setCode] = useState('');
  const countdown = useCountdown(OTP_RESEND_COOLDOWN_SECONDS);

  const handleCodeChange = (nextCode) => {
    setCode(nextCode);
    if (errorCode) clearRequestError('verifyOtp');
  };

  const handleSubmit = async () => {
    const result = await verifyOtp(code);
    if (result.ok) navigate(getPostAuthRoute(result.data), { replace: true });
  };

  const handleResend = async () => {
    const result = await sendOtp();
    if (result.ok) {
      setCode('');
      clearRequestError('verifyOtp');
      countdown.restart();
    }
  };

  return (
    <AuthStepLayout
      backLabel={AUTH_COPY.BACK}
      onBack={() => navigate(ROUTES.AUTH.SIGN_IN_PHONE)}
      header={
        <StepHeader title={AUTH_COPY.OTP_TITLE} description={AUTH_COPY.OTP_SUBTITLE(phone)} />
      }
    >
      <AuthForm
        onSubmit={handleSubmit}
        submitLabel={AUTH_COPY.VERIFY}
        canSubmit={validateCode(code, OTP_LENGTH) === null}
        isSubmitting={isVerifying}
        className="-mt-2"
      >
        <div className="flex flex-col gap-6">
          <OtpInput
            length={OTP_LENGTH}
            value={code}
            onChange={handleCodeChange}
            invalid={Boolean(errorCode)}
            describedBy={errorCode ? messageId : undefined}
            label={AUTH_COPY.OTP_GROUP_LABEL}
            autoFocus
          />
          <FieldMessage id={messageId} tone={FIELD_MESSAGE_TONES.ERROR}>
            {getAuthErrorMessage(errorCode)}
          </FieldMessage>
          <ResendPrompt
            prompt={AUTH_COPY.OTP_RESEND_PROMPT}
            canResend={!countdown.isRunning}
            actionLabel={
              countdown.isRunning
                ? AUTH_COPY.OTP_RESEND_IN(formatCountdown(countdown.secondsLeft))
                : AUTH_COPY.OTP_RESEND
            }
            isResending={isResending}
            onResend={handleResend}
          />
        </div>
      </AuthForm>
    </AuthStepLayout>
  );
}
