/**
 * Narrow white card with a centred title and subtitle (frame 3f).
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {import('react').ReactNode} props.children
 */
export function ProfileCard({ title, description, children }) {
  return (
    <section className="flex w-full max-w-card-sm flex-col gap-6 rounded-2xl border border-stroke bg-surface px-10 py-12 shadow-card">
      <header className="flex flex-col gap-5 text-center">
        <h1 className="text-title font-bold text-content">{title}</h1>
        <p className="text-sm tracking-copy text-content-muted">{description}</p>
      </header>
      {children}
    </section>
  );
}
