/**
 * Row of stat cards with a rule under it (C1).
 * @param {object} props
 * @param {string} props.label  accessible name of the list
 * @param {import('react').ReactNode} props.children  StatCard items
 */
export function StatsRow({ label, children }) {
  return (
    <>
      <ul aria-label={label} className="mt-7.75 grid grid-cols-2 gap-6 xl:grid-cols-4">
        {children}
      </ul>
      <hr className="mt-5.75 border-stroke-subtle" />
    </>
  );
}
