/**
 * "Make it yours" card that holds the theme pickers.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {import('react').ReactNode} props.children
 */
export function CustomizePanel({ title, description, children }) {
  return (
    <section className="flex-1 rounded-2xl border border-stroke bg-surface p-7 pt-6">
      <h2 className="text-xl font-bold text-content">{title}</h2>
      <p className="mt-5.75 text-caption tracking-copy text-content-muted">{description}</p>
      <div className="mt-6 flex flex-col gap-5.25">{children}</div>
    </section>
  );
}
