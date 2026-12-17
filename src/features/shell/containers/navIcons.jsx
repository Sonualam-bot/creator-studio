import {
  BookOpenIcon,
  CalendarIcon,
  ChartIcon,
  HandshakeIcon,
  HomeIcon,
  ImagesIcon,
  MessageIcon,
  WalletIcon,
  ZapIcon,
} from '@/components/icons';
import { NAV_ICONS } from '@/config';

/** Icon component for each NAV_ICONS name in navigation config. */
export const NAV_ICON_COMPONENTS = Object.freeze({
  [NAV_ICONS.HOME]: HomeIcon,
  [NAV_ICONS.CALENDAR]: CalendarIcon,
  [NAV_ICONS.MESSAGE]: MessageIcon,
  [NAV_ICONS.CHART]: ChartIcon,
  [NAV_ICONS.HANDSHAKE]: HandshakeIcon,
  [NAV_ICONS.ZAP]: ZapIcon,
  [NAV_ICONS.IMAGES]: ImagesIcon,
  [NAV_ICONS.WALLET]: WalletIcon,
  [NAV_ICONS.BOOK]: BookOpenIcon,
});

export const renderNavIcon = (item) => {
  const Icon = NAV_ICON_COMPONENTS[item.icon];
  return <Icon />;
};
