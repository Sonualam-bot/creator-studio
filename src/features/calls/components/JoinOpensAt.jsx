/**
 * Placeholder for the join button until the join window opens (C1).
 * @param {object} props
 * @param {string} props.children  "Opens at 3:50 PM"
 */
export function JoinOpensAt({ children }) {
  return (
    <p className="flex h-8.25 items-center justify-center rounded-lg bg-surface-inverse-raised text-caption font-semibold text-content-inverse-muted">
      {children}
    </p>
  );
}
