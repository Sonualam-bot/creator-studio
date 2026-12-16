import { useNavigate } from 'react-router';
import { PlaceholderScreen } from '@/components/layout';
import { Button, BUTTON_VARIANTS } from '@/components/ui';
import { ROUTES } from '@/config';
import { useAuthActions } from '../state';

const SIGN_OUT_LABEL = 'Sign out';

/** Temporary signed-in screen with sign-out, until onboarding and bookings are built. */
export function SignedInPlaceholderContainer({ title, frameCode }) {
  const navigate = useNavigate();
  const { signOut } = useAuthActions();

  const handleSignOut = async () => {
    await signOut();
    navigate(ROUTES.AUTH.SIGN_IN, { replace: true });
  };

  return (
    <PlaceholderScreen
      title={title}
      frameCode={frameCode}
      action={
        <Button variant={BUTTON_VARIANTS.SECONDARY} onClick={handleSignOut}>
          {SIGN_OUT_LABEL}
        </Button>
      }
    />
  );
}
