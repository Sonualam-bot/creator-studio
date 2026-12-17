/**
 * Calls dashboard layout (C1): heading with an action, stats, then requests and upcoming calls
 * beside the next-call column (stacked below xl).
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {import('react').ReactNode} props.action
 * @param {import('react').ReactNode} props.stats
 * @param {import('react').ReactNode} props.main
 * @param {import('react').ReactNode} props.aside
 * @param {import('react').ReactNode} [props.children]  dialogs, panels and toasts
 */
export function CallsPage({ title, subtitle, action, stats, main, aside, children }) {
  return (
    <main className="px-8.5 pt-7.5 pb-16 xl:pr-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-content-strong">{title}</h1>
          <p className="mt-1.5 text-sm text-content-muted">{subtitle}</p>
        </div>
        {action}
      </header>
      {stats}
      <div className="mt-8 flex flex-col gap-6.25 xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1">{main}</div>
        <div className="flex flex-col gap-4 xl:w-85">{aside}</div>
      </div>
      {children}
    </main>
  );
}
