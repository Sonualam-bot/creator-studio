const WINDOW_DOTS = Object.freeze(['close', 'minimize', 'zoom']);

/**
 * Browser window around the site preview: title bar with the site's address, then a scrolling
 * viewport.
 * @param {object} props
 * @param {string} props.url
 * @param {import('react').ReactNode} props.children
 */
export function BrowserFrame({ url, children }) {
  return (
    <div className="flex h-190.75 flex-col overflow-hidden rounded-2xl border border-stroke bg-surface shadow-card">
      <div className="flex h-10.75 shrink-0 items-center gap-2 bg-surface-sunken pl-3.75">
        {WINDOW_DOTS.map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-surface-placeholder" />
        ))}
        <span className="flex h-6 items-center rounded-control bg-surface px-3 text-xs font-medium text-content-subtle">
          {url}
        </span>
      </div>
      <div className="min-h-0 flex-1 scrollbar-preview overflow-y-auto">{children}</div>
    </div>
  );
}
