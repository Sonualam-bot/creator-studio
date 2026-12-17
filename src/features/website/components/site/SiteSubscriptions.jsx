/**
 * Membership plans with a subscribe button each.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.viewAll
 * @param {string} props.action
 * @param {Array<{ id: string, name: string, price: string, period: string, perks: string }>} props.plans
 */
export function SiteSubscriptions({ title, viewAll, action, plans }) {
  return (
    <div className="mt-6.25">
      <div className="flex items-baseline justify-between">
        <h3 className="text-xl font-semibold text-content">{title}</h3>
        <span className="text-sm font-medium text-content-strong">{viewAll}</span>
      </div>
      <ul className="mt-3.5 flex flex-col gap-4">
        {plans.map((plan) => (
          <li key={plan.id} className="rounded-2xl bg-surface-sunken px-5.5 pt-5 pb-6.5">
            <p className="text-lg font-semibold text-content">{plan.name}</p>
            <p className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold text-content">{plan.price}</span>
              <span className="text-sm text-content-subtle">{plan.period}</span>
            </p>
            <p className="mt-1 text-sm text-content-subtle">{plan.perks}</p>
            <span className="mt-3 flex h-13 items-center justify-center rounded-lg bg-site-accent text-lg font-semibold text-on-primary">
              {action}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
