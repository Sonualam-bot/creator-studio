import { AuthProvider } from '@/features/auth';
import { ComposeProviders } from './ComposeProviders';

/**
 * Global feature providers, outermost first. Route-scoped providers (e.g. Availability) wrap
 * their own routes instead of living here.
 */
const GLOBAL_PROVIDERS = [AuthProvider];

export function AppProviders({ children }) {
  return <ComposeProviders providers={GLOBAL_PROVIDERS}>{children}</ComposeProviders>;
}
