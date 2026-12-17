import { BadgeCheckIcon, ChevronDownIcon, ImageIcon, UserIcon } from '@/components/icons';

/**
 * Cover photo, avatar, name, bio and the two profile actions.
 * @param {object} props
 * @param {string} props.name
 * @param {string|null} props.avatarUrl
 * @param {string} props.bio
 * @param {string} props.seeMore
 * @param {string} props.primaryAction
 * @param {string} props.secondaryAction
 */
export function SiteProfileCard({ name, avatarUrl, bio, seeMore, primaryAction, secondaryAction }) {
  return (
    <div className="flex flex-col items-center rounded-4xl bg-surface-sunken text-center">
      <div className="grid h-110 w-full place-items-center rounded-4xl bg-media-placeholder text-content">
        <ImageIcon className="size-8" />
      </div>
      <div className="-mt-14.5 grid size-29.5 place-items-center overflow-hidden rounded-full border-4 border-site-accent bg-surface-placeholder text-on-placeholder">
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="size-full object-cover" />
        ) : (
          <UserIcon className="size-12" />
        )}
      </div>
      <p className="mt-1.5 flex items-center gap-2 text-3xl font-semibold text-content">
        {name}
        <BadgeCheckIcon className="size-6 text-content-subtle" />
      </p>
      <p className="mt-3 px-7 text-body leading-5 text-content-muted">
        {bio} <span className="font-semibold text-site-accent">{seeMore}</span>
      </p>
      <div className="mt-4 flex w-full gap-4 px-6">
        <span className="flex h-12.5 flex-1 items-center justify-center rounded-lg bg-site-accent text-lg font-semibold text-on-primary">
          {primaryAction}
        </span>
        <span className="flex h-12.5 flex-1 items-center justify-center gap-2 rounded-lg bg-surface text-lg font-medium text-content">
          {secondaryAction}
          <ChevronDownIcon className="size-4.5" />
        </span>
      </div>
    </div>
  );
}
