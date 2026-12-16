import { cn } from '@/utils/cn';

/**
 * The white modal card every auth step sits in.
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 */
export function AuthCard({ children, className }) {
  return (
    <section
      className={cn(
        'w-full max-w-auth-card overflow-hidden rounded-3xl border border-stroke bg-surface shadow-card',
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Padded region inside the card. Stack several with a Divider between them (frame 3a). */
export function AuthCardSection({ children, className }) {
  return <div className={cn('px-12 py-12', className)}>{children}</div>;
}
