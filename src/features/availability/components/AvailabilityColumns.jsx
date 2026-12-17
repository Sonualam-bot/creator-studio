/**
 * Two-column body of the Availability tab: weekly hours on the left, side cards on the right
 * (stacked below xl).
 * @param {object} props
 * @param {import('react').ReactNode} props.main
 * @param {import('react').ReactNode} props.aside
 */
export function AvailabilityColumns({ main, aside }) {
  return (
    <div className="flex flex-col gap-6.5 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1">{main}</div>
      <div className="flex flex-col gap-4.25 xl:w-89.5">{aside}</div>
    </div>
  );
}
