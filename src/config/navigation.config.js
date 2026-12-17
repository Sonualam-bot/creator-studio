import { ROUTES } from './routes.config';

/** Sidebar icons, by name; the shell maps them to components. */
export const NAV_ICONS = Object.freeze({
  HOME: 'home',
  CALENDAR: 'calendar',
  MESSAGE: 'message',
  CHART: 'chart',
  HANDSHAKE: 'handshake',
  ZAP: 'zap',
  IMAGES: 'images',
  WALLET: 'wallet',
  BOOK: 'book',
});

const item = (id, label, to, icon, badgeKey) => Object.freeze({ id, label, to, icon, badgeKey });

/** App sidebar sections, in order (frames C0/C5). */
export const SIDEBAR_SECTIONS = Object.freeze([
  Object.freeze({
    id: 'overview',
    label: 'Overview',
    items: Object.freeze([
      item('home', 'Home', ROUTES.APP.HOME, NAV_ICONS.HOME),
      item('bookings', 'Bookings', ROUTES.BOOKINGS.ROOT, NAV_ICONS.CALENDAR),
      item('messages', 'Messages', ROUTES.APP.MESSAGES, NAV_ICONS.MESSAGE),
      item('analytics', 'Analytics', ROUTES.APP.ANALYTICS, NAV_ICONS.CHART),
    ]),
  }),
  Object.freeze({
    id: 'main',
    label: 'Main',
    items: Object.freeze([
      item('brands', 'Brands & Work', ROUTES.APP.BRANDS, NAV_ICONS.HANDSHAKE, 'brandRequests'),
      item('dm', 'DM Automation', ROUTES.APP.DM_AUTOMATION, NAV_ICONS.ZAP),
      item('scheduling', 'Scheduling Posts', ROUTES.APP.SCHEDULING, NAV_ICONS.IMAGES),
    ]),
  }),
  Object.freeze({
    id: 'more',
    label: 'More',
    items: Object.freeze([
      item('wallet', 'Wallet & Earnings', ROUTES.APP.WALLET, NAV_ICONS.WALLET),
      item('learn', 'Learn & Earn', ROUTES.APP.LEARN, NAV_ICONS.BOOK),
    ]),
  }),
]);
