import { Outlet } from 'react-router';
import { AuthLayout } from '@/components/layout';

/** Route-level wrapper so the layout itself stays router-agnostic. */
export function AuthLayoutRoute() {
  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  );
}
