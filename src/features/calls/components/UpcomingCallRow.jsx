import { Avatar, AVATAR_TONES } from '@/components/ui';

/**
 * One booked call in the upcoming list (C1, C48, C50).
 * @param {object} props
 * @param {import('react').ReactNode} props.dateTile
 * @param {string} props.name
 * @param {string} props.initials
 * @param {import('react').ReactNode} props.modeIcon
 * @param {string} props.meta     "4:00 – 4:30 PM · Video · 30 min · ₹1,500"
 * @param {import('react').ReactNode} [props.status]   countdown or live chip
 * @param {import('react').ReactNode} [props.actions]  Join, Details
 * @param {import('react').ReactNode} props.menu
 */
export function UpcomingCallRow({
  dateTile,
  name,
  initials,
  modeIcon,
  meta,
  status,
  actions,
  menu,
}) {
  return (
    <li className="flex items-center gap-5 border-b border-stroke py-4 pr-5 pl-5 last:border-b-0">
      {dateTile}
      <div className="flex min-w-0 flex-1 gap-1.5">
        <Avatar initials={initials} tone={AVATAR_TONES.SUBTLE} className="size-6 text-2xs" />
        <div className="min-w-0">
          <h3 className="text-body leading-5 font-semibold text-content-strong">{name}</h3>
          <p className="mt-1 flex items-center gap-2 text-caption text-content-muted">
            {modeIcon}
            {meta}
          </p>
        </div>
      </div>
      {status}
      {actions}
      {menu}
    </li>
  );
}
