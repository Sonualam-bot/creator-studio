import { TrendingUpIcon } from '@/components/icons';

/**
 * One total with its weekly change (C1).
 * @param {object} props
 * @param {import('react').ReactNode} props.icon
 * @param {string} props.label
 * @param {string} props.value
 * @param {string} props.delta        e.g. "+12"
 * @param {string} props.deltaSuffix  e.g. "from last week"
 */
export function StatCard({ icon, label, value, delta, deltaSuffix }) {
  return (
    <li className="rounded-xl border border-stroke bg-surface p-2.5">
      <div className="rounded-lg bg-surface-stat px-2 pt-1.25 pb-3">
        <p className="flex items-center gap-1.5 text-body leading-5 text-content-faint">
          <span className="flex size-5 items-center justify-center rounded-sm bg-stat-icon-surface text-stat-icon">
            {icon}
          </span>
          {label}
        </p>
        <p className="pl-6.5 text-lg leading-6.5 font-semibold text-content-strong">{value}</p>
      </div>
      <p className="mt-4.25 flex items-center gap-1.5 px-1 pb-1.75 text-body text-content-faint">
        <TrendingUpIcon className="size-4 text-trend-up" />
        <span className="font-medium text-trend-up">{delta}</span>
        {deltaSuffix}
      </p>
    </li>
  );
}
