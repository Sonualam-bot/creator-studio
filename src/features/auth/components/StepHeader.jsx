/**
 * Left-aligned title + description used by every step after 3a.
 * @param {object} props
 * @param {string} props.title
 * @param {import('react').ReactNode} props.description
 */
export function StepHeader({ title, description }) {
  return (
    <header className="flex flex-col gap-2">
      <h1 className="text-lg font-medium text-content">{title}</h1>
      <p className="text-body text-content-muted">{description}</p>
    </header>
  );
}
