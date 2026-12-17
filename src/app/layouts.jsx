import { Outlet } from 'react-router';
import { AuthLayout } from '@/components/layout';
import { AvailabilityProvider } from '@/features/availability';
import { CallNotificationContainer, CallsProvider } from '@/features/calls';
import { ProfileProvider } from '@/features/profile';
import { AppShellContainer, ShellProvider } from '@/features/shell';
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

/**
 * Signed-in app pages share the sidebar shell; its Provider holds the sidebar badge counts.
 * Calls live at this level too, so the call reminders (C51, C51b) show on every page.
 */
export function AppShellRoute() {
  return (
    <ShellProvider>
      <CallsProvider>
        <AppShellContainer />
        <CallNotificationContainer />
      </CallsProvider>
    </ShellProvider>
  );
}

/**
 * Bookings home (C0) and Availability (C5) share one availability Provider, so the checklist
 * sees saved hours and the editor keeps its draft while the user stays in Bookings.
 */
export function BookingsLayoutRoute() {
  return (
    <AvailabilityProvider>
      <Outlet />
    </AvailabilityProvider>
  );
}
