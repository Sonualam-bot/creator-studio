import { useRef } from 'react';
import { useElementWidth } from '@/hooks';
import { SiteEventCard } from './SiteEventCard';
import { SiteFeed } from './SiteFeed';
import { SiteHighlights } from './SiteHighlights';
import { SiteNav } from './SiteNav';
import { SiteProfileCard } from './SiteProfileCard';
import { SiteSubscriptions } from './SiteSubscriptions';

/**
 * The creator's website, laid out at `siteWidth` and shrunk to the width it is given, so it looks
 * the same in any window. It is a picture of the site, so it is inert: nothing inside can be
 * focused or clicked.
 * @param {object} props
 * @param {string} props.label  accessible name of the preview
 * @param {{ name: string, avatarUrl: string|null }} props.creator
 * @param {object} props.content  sample content, see sampleSite.js
 * @param {string} props.color  a SITE_COLORS id
 * @param {string} props.font  a SITE_FONTS id
 * @param {number} props.siteWidth  layout width of the site, in px
 * @param {number} props.defaultScale  scale until the available width is measured
 */
export function SitePreview({ label, creator, content, color, font, siteWidth, defaultScale }) {
  const { nav, profile, highlights, feed, event, subscriptions } = content;
  const containerRef = useRef(null);
  const availableWidth = useElementWidth(containerRef);
  const scale = availableWidth ? availableWidth / siteWidth : defaultScale;
  return (
    <div ref={containerRef} role="img" aria-label={label}>
      {/* zoom (not transform) so the shrunken site also takes up less layout space. The scale is
          measured at runtime, the one case where an inline style is allowed. */}
      <div
        inert
        data-site-color={color}
        data-site-font={font}
        className="font-site text-content"
        style={{ zoom: scale }}
      >
        <SiteNav {...nav} />
        <div className="mx-auto flex max-w-(--container-site) items-start gap-7 pt-13.5">
          <div className="flex w-105 shrink-0 flex-col gap-7.5">
            <SiteProfileCard name={creator.name} avatarUrl={creator.avatarUrl} {...profile} />
            <SiteHighlights {...highlights} />
          </div>
          <SiteFeed {...feed} />
          <div className="w-81.5 shrink-0">
            <SiteEventCard {...event} />
            <SiteSubscriptions {...subscriptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
