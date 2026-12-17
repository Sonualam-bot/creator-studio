import { CreditCardIcon, ImageIcon, LinkIcon } from '@/components/icons';
import { WEBSITE_COPY } from '../copy';

/** Benefit lines under the customizer, in design order. */
export const BENEFITS = Object.freeze([
  Object.freeze({ id: 'exclusive', icon: ImageIcon, text: WEBSITE_COPY.BENEFITS.EXCLUSIVE }),
  Object.freeze({
    id: 'memberships',
    icon: CreditCardIcon,
    text: WEBSITE_COPY.BENEFITS.MEMBERSHIPS,
  }),
  Object.freeze({ id: 'bio-link', icon: LinkIcon, text: WEBSITE_COPY.BENEFITS.BIO_LINK }),
]);

/** Name shown on the preview: the creator's full name, or their username if names are empty. */
export const getCreatorName = ({ firstName, lastName, username }) =>
  [firstName, lastName].filter(Boolean).join(' ') || username;
