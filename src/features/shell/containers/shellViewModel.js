import { SIDEBAR_SECTIONS } from '@/config';
import { formatPublicUrl, getInitials } from '@/utils/formatters';

const ALL_ITEMS = SIDEBAR_SECTIONS.flatMap((section) => section.items);

/** The sidebar item for `pathname`: the one whose route is the longest prefix of it. */
export function getActiveNavItemId(pathname) {
  const matches = ALL_ITEMS.filter(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
  matches.sort((a, b) => b.to.length - a.to.length);
  return matches[0]?.id ?? null;
}

/** What the sidebar shows about the signed-in creator. */
export function getCreatorSummary(user) {
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username;
  return {
    name,
    detail: user.email ?? user.phone ?? '',
    initials: getInitials(name || user.email || ''),
    avatarUrl: user.avatarUrl,
    siteUrl: formatPublicUrl(user.username),
  };
}
