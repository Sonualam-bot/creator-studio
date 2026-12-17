import { SendIcon } from '@/components/icons';
import { cn } from '@/utils/cn';

/**
 * Top bar of the creator's site.
 * @param {object} props
 * @param {string[]} props.tabs  the first one is shown as active
 * @param {string} props.logIn
 * @param {string} props.join
 */
export function SiteNav({ tabs, logIn, join }) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-stroke px-10.5">
      <nav className="flex gap-9.5 self-start pt-8 text-lg">
        {tabs.map((tab, index) => (
          <span
            key={tab}
            className={cn(
              'leading-5.5',
              index === 0
                ? 'border-b-2 border-content font-semibold text-content'
                : 'font-medium text-content-muted',
            )}
          >
            {tab}
          </span>
        ))}
      </nav>
      <div className="flex items-center pt-1.5">
        <span className="text-lg font-semibold text-content">{logIn}</span>
        <span className="ml-7 flex h-14 items-center rounded-lg bg-site-accent px-7 text-lg font-semibold text-on-primary">
          {join}
        </span>
        <span className="ml-5 grid size-9 place-items-center rounded-full bg-surface-muted text-content-muted">
          <SendIcon className="size-4.5" />
        </span>
      </div>
    </header>
  );
}
