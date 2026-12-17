/**
 * Bookings home layout (C0): heading, hero, checklist.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {import('react').ReactNode} props.hero
 * @param {import('react').ReactNode} props.checklist
 */
export function BookingsHomePage({ title, subtitle, hero, checklist }) {
  return (
    <main className="px-10 pt-9.75 pb-16">
      <h1 className="text-title font-semibold text-content-strong">{title}</h1>
      <p className="mt-1 text-sm text-content-muted">{subtitle}</p>
      <div className="mt-4.75 flex flex-col gap-5.25">
        {hero}
        {checklist}
      </div>
    </main>
  );
}
