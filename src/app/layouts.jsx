import { Outlet } from 'react-router';
import { AuthLayout } from '@/components/layout';
import { ProfileProvider } from '@/features/profile';
import { WebsiteProvider } from '@/features/website';

/** Route-level wrapper so the layout itself stays router-agnostic. */
export function AuthLayoutRoute() {
  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  );
}

/**
 * Onboarding (3f) sits on the same landing backdrop as auth. Its Provider is route-scoped, so
 * profile state exists only while the user is onboarding.
 */
export function OnboardingLayoutRoute() {
  return (
    <AuthLayout>
      <ProfileProvider>
        <Outlet />
      </ProfileProvider>
    </AuthLayout>
  );
}

/** Website setup (3g) is a full page with its own route-scoped Provider. */
export function WebsiteLayoutRoute() {
  return (
    <WebsiteProvider>
      <Outlet />
    </WebsiteProvider>
  );
}
