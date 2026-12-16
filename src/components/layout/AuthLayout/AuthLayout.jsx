import { LandingBackdrop } from './LandingBackdrop';

/**
 * Full-page shell for the auth flow: lo-fi landing page behind, card centered on top.
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 */
export function AuthLayout({ children }) {
  return (
    <div className="relative min-h-dvh bg-surface">
      <LandingBackdrop />
      <main className="relative flex min-h-dvh items-center justify-center p-6">{children}</main>
    </div>
  );
}
