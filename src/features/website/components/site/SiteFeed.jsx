import { PinIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { SiteMediaGrid } from './SiteMediaGrid';

function Post({ post, pinnedLabel, seeMore }) {
  return (
    <article className="border-b border-surface-sunken pt-5 pb-3 first:pt-0">
      <p className="flex items-center gap-2 text-sm text-content-subtle">
        {post.pinned && (
          <span className="flex items-center gap-1 font-medium text-content-muted">
            <PinIcon className="size-4" />
            {pinnedLabel}
          </span>
        )}
        {post.time}
      </p>
      {post.media && (
        <div className="mt-3">
          <SiteMediaGrid layout={post.media.layout} more={post.media.more} />
        </div>
      )}
      {post.caption && <p className="mt-4 text-lg text-content">{post.caption}</p>}
      {post.text && (
        <>
          <p className="mt-3 text-lg leading-5.5 text-content">{post.text}</p>
          <p className="mt-2 mb-1.5 text-sm font-semibold text-content-strong">{seeMore}</p>
        </>
      )}
    </article>
  );
}

/**
 * Filter chips and the list of posts.
 * @param {object} props
 * @param {string[]} props.filters  the first one is shown as active
 * @param {string} props.title
 * @param {Array<object>} props.posts
 * @param {string} props.pinnedLabel
 * @param {string} props.seeMore
 */
export function SiteFeed({ filters, title, posts, pinnedLabel, seeMore }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex gap-1.5">
        {filters.map((filter, index) => (
          <span
            key={filter}
            className={cn(
              'flex h-10.5 items-center rounded-full px-5 text-base',
              index === 0
                ? 'bg-content font-semibold text-on-primary'
                : 'border border-stroke-subtle font-medium text-content-muted',
            )}
          >
            {filter}
          </span>
        ))}
      </div>
      <h3 className="mt-2.5 text-lg font-semibold text-content">{title}</h3>
      <div className="mt-5">
        {posts.map((post) => (
          <Post key={post.id} post={post} pinnedLabel={pinnedLabel} seeMore={seeMore} />
        ))}
      </div>
    </div>
  );
}
