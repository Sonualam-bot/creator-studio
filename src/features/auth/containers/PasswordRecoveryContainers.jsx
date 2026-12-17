import { Form } from '@/components/ui';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/config';
import { AuthStepLayout, IdentifierChip, ResendPrompt, StepHeader } from '../components';
import { AUTH_COPY } from '../copy';
import { selectIdentifier, selectIsLoading, useAuthActions, useAuthState } from '../state';

/** Shared chrome for both recovery frames: back button + email chip. */
function RecoveryStep({ onBack, header, children }) {
  const navigate = useNavigate();
  const email = useAuthState(selectIdentifier);
  return (
    <AuthStepLayout
      backLabel={AUTH_COPY.BACK}
      onBack={onBack}
      identifier={
        <IdentifierChip
          value={email}
          editLabel={AUTH_COPY.EDIT}
          onEdit={() => navigate(ROUTES.AUTH.SIGN_IN)}
        />
      }
      header={header}
    >
      {children}
    </AuthStepLayout>
  );
}

/** Frame 3b-recovery-1: request a reset link for the email entered in 3a. */
export function ForgotPasswordContainer() {
  const navigate = useNavigate();
  const { requestPasswordReset } = useAuthActions();
  const isSending = useAuthState(selectIsLoading('resetPassword'));

  const handleSubmit = async () => {
    const result = await requestPasswordReset();
    if (result.ok) navigate(ROUTES.AUTH.CHECK_INBOX);
  };

  return (
    <RecoveryStep
      onBack={() => navigate(ROUTES.AUTH.PASSWORD)}
      header={<StepHeader title={AUTH_COPY.RESET_TITLE} description={AUTH_COPY.RESET_SUBTITLE} />}
    >
      <Form
        onSubmit={handleSubmit}
        submitLabel={AUTH_COPY.SEND_RESET_LINK}
        isSubmitting={isSending}
      />
    </RecoveryStep>
  );
}

/** Frame 3b-recovery-2: confirmation that the reset link was sent. */
export function CheckInboxContainer() {
  const navigate = useNavigate();
  const email = useAuthState(selectIdentifier);

  return (
    <RecoveryStep
      onBack={() => navigate(ROUTES.AUTH.FORGOT_PASSWORD)}
      header={
        <StepHeader title={AUTH_COPY.INBOX_TITLE} description={AUTH_COPY.INBOX_SUBTITLE(email)} />
      }
    >
      <Form
        onSubmit={() => navigate(ROUTES.AUTH.PASSWORD)}
        submitLabel={AUTH_COPY.BACK_TO_LOG_IN}
        footer={
          <ResendPrompt
            align="start"
            prompt={AUTH_COPY.INBOX_RESEND_PROMPT}
            actionLabel={AUTH_COPY.INBOX_RESEND}
            canResend
            onResend={() => navigate(ROUTES.AUTH.FORGOT_PASSWORD)}
          />
        }
      />
    </RecoveryStep>
  );
}
