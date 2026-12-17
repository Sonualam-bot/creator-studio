import { ImageIcon } from '@/components/icons';
import { MEDIA_LAYOUTS, WEBSITE_CONFIG } from '@/config';
import { cn } from '@/utils/cn';

const SMALL_GRID_CLASSES = Object.freeze({
  [MEDIA_LAYOUTS.MOSAIC_FIVE]: 'grid-cols-2',
  [MEDIA_LAYOUTS.MOSAIC_THREE]: 'grid-cols-1',
});

function Tile({ more, className }) {
  if (more) {
    return (
      <span className="grid place-items-center bg-media-more text-2xl font-semibold text-on-primary">
        {more}
      </span>
    );
  }
  return (
    <span className={cn('grid place-items-center bg-media-placeholder text-content', className)}>
      <ImageIcon className="size-5" />
    </span>
  );
}

/**
 * Empty image tiles for a post: one large tile and a grid of small ones.
 * @param {object} props
 * @param {'mosaic-five'|'mosaic-three'} props.layout
 * @param {string} [props.more]  shown on the last small tile, e.g. "+3"
 */
export function SiteMediaGrid({ layout, more }) {
  const smallCount = WEBSITE_CONFIG.MEDIA_SMALL_TILES[layout];
  return (
    <div className="flex h-93 gap-1.5 overflow-hidden rounded-2xl">
      <Tile className="w-7/12 shrink-0" />
      <div className={cn('grid flex-1 grid-rows-2 gap-1.5', SMALL_GRID_CLASSES[layout])}>
        {Array.from({ length: smallCount }, (_, index) => (
          <Tile key={index} more={index === smallCount - 1 ? more : undefined} />
        ))}
      </div>
    </div>
  );
}
