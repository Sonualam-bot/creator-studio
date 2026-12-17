import { ChevronRightIcon } from '@/components/icons';
import { Avatar } from '@/components/ui';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * "Your website" card that opens the creator's public page.
 * @param {object} props
 * @param {string} props.heading
 * @param {string} props.url  shown without protocol, e.g. creators.app/aanya
 * @param {string} props.initials
 * @param {string|null} [props.avatarUrl]
 * @param {string} props.openLabel  accessible name of the link
 */
export function WebsiteLinkCard({ heading, url, initials, avatarUrl, openLabel }) {
  return (
    <div className="mt-5.75">
      <p className="text-xs text-content-subtle uppercase">{heading}</p>
      <a
        href={`https://${url}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${openLabel}: ${url}`}
        className={cn(
          FOCUS_RING_CLASSES,
          'mt-3.75 flex h-13.5 items-center gap-2.5 rounded-xl border border-stroke bg-surface px-2.75 text-caption font-medium text-content-strong hover:bg-surface-muted',
        )}
      >
        <Avatar initials={initials} src={avatarUrl} />
        <span className="truncate">{url}</span>
        <ChevronRightIcon className="ml-auto text-content-subtle" />
      </a>
    </div>
  );
}
