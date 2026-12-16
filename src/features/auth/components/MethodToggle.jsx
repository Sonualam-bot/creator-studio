/**
 * Small inline action that switches between email and phone sign-in (frame 3a).
 * @param {object} props
 * @param {string} props.label
 * @param {import('react').ReactNode} props.icon
 * @param {() => void} props.onClick
 */
export function MethodToggle({ label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-sm text-body font-medium text-content-muted transition-colors hover:text-content focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
    >
      {icon}
      {label}
    </button>
  );
}
