import { ComposeProviders } from './ComposeProviders';

/**
 * Global feature providers, outermost first. Feature providers are registered here as they are
 * built (Auth, Notifications). Route-scoped providers (Availability) wrap their own routes.
 */
const GLOBAL_PROVIDERS = [];

export function AppProviders({ children }) {
  return <ComposeProviders providers={GLOBAL_PROVIDERS}>{children}</ComposeProviders>;
}
