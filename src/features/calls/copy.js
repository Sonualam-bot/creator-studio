import { BOOKINGS_CONFIG, CALL_MODES, CALLS_CONFIG } from '@/config';
import { formatList } from '@/utils/formatters';

const plural = (count, one, many) => (count === 1 ? one : many);
const firstName = (name) => name.split(' ')[0];

/** Copy for the calls dashboard (C1–C50) and the call notifications (C51, C51b). */
export const CALLS_COPY = Object.freeze({
  TITLE: 'Bookings',
  SUBTITLE: 'Manage 1:1 call requests from fans and brands, and your upcoming calls.',
  MANAGE: 'Manage availability & Pricing',
  LOADING: 'Loading your calls…',
  LOAD_ERROR: 'We couldn’t load your calls.',
  RETRY: 'Try again',
  ERROR: 'Something went wrong. Please try again.',

  STATS: Object.freeze({
    LABEL: 'Call stats',
    DELTA: (count) => `+${count}`,
    DELTA_SUFFIX: 'from last week',
    ITEMS: Object.freeze({
      liveStreams: 'Total live streams',
      videoCalls: 'Total video calls',
      audioCalls: 'Total audio calls',
      bookings: 'Total bookings',
    }),
  }),

  TABS_LABEL: 'Requests from',
  TABS: Object.freeze({ FANS: 'Fans', BRANDS: 'Brands' }),
  PAST_CALLS: 'Past calls',

  MODES: Object.freeze({ [CALL_MODES.VIDEO]: 'Video', [CALL_MODES.VOICE]: 'Voice' }),
  MODE_CALLS: Object.freeze({ [CALL_MODES.VIDEO]: 'Video call', [CALL_MODES.VOICE]: 'Voice call' }),
  MINUTES: (count) => `${count} min`,
  TODAY: 'Today',

  REQUESTS: Object.freeze({
    TITLE: 'Needs your response',
    EXPIRY: `Unanswered requests expire after ${BOOKINGS_CONFIG.REQUEST_EXPIRY_HOURS}h, or ${BOOKINGS_CONFIG.REQUEST_EXPIRY_BEFORE_CALL_HOURS}h before the call`,
    EMPTY: 'You’re all caught up. New requests will show up here.',
    RESPOND_IN: (time) => `Respond in ${time}`,
    CLASH: (count) =>
      `${count} other ${plural(count, 'request', 'requests')} for this time · the first one you accept gets the slot`,
    FIRST_TIME: 'First-time booking',
    BOOKED_BEFORE: (count) => `Booked ${count} ${plural(count, 'call', 'calls')} before`,
    VIEW_DETAILS: 'View details',
    VIEW_DETAILS_LABEL: (name) => `View details of ${name}’s request`,
    DECLINE: 'Decline',
    ACCEPT: 'Accept',
  }),

  UPCOMING: Object.freeze({
    TITLE: 'Upcoming',
    EMPTY: 'No upcoming calls yet. Accepted requests show up here.',
    STARTS_IN: (time) => `Starts in ${time}`,
    LIVE: 'Live',
    JOIN: 'Join',
    JOIN_NOW: 'Join now',
    DETAILS: 'Details',
    MORE: (name) => `More actions for the call with ${name}`,
    MENU: Object.freeze({
      DETAILS: 'View details',
      CANCEL: 'Cancel call',
      CANCEL_ALL: 'Cancel all upcoming calls',
    }),
  }),

  NEXT: Object.freeze({
    KICKER: 'Next call',
    LIVE_KICKER: 'Live now',
    IN: (time) => `in ${time}`,
    STARTED: (time) => `Started ${time} ago`,
    OPENS_AT: (time) => `Opens at ${time}`,
    JOIN: 'Join call',
    JOIN_NOW: 'Join now',
    JOIN_HINT: `You can join ${BOOKINGS_CONFIG.JOIN_WINDOW_MINUTES} minutes before the call.`,
    LOBBY_HINT: (name) => `Check your camera and mic in the lobby before ${firstName(name)} joins.`,
    WAITING: (name) => `${firstName(name)} is waiting for you.`,
  }),

  AGENT: Object.freeze({
    SUMMARY: (brands) =>
      `Your AI agent spoke with ${brands.length} ${plural(brands.length, 'brand', 'brands')} — ${formatList(brands)}`,
    VIEW_ALL: 'View all',
  }),

  DETAILS: Object.freeze({
    CLOSE: 'Close',
    MEMBER_SINCE: (date) => `Fan since ${date}`,
    BRAND: 'Brand',
    CALL: 'Call',
    WHEN: 'When',
    PAYMENT: 'Payment',
    PAID: (price) => `${price} paid`,
    HELD: (name) =>
      `Held safely until you accept. Refunded to ${firstName(name)} automatically if you decline.`,
    BOOKED: (name) => `Refunded to ${firstName(name)} automatically if you cancel.`,
    EXPIRED: 'Request expired',
    EXPIRED_REFUND: (name) => `Refunded to ${firstName(name)} automatically.`,
    MESSAGE: (name) => `Message from ${firstName(name)}`,
    CANCEL: 'Cancel call',
  }),

  DECLINE: Object.freeze({
    TITLE: (name) => `Decline ${firstName(name)}’s request?`,
    CLOSE: 'Close',
    REASON: 'Reason',
    REASONS: Object.freeze({
      unavailable: 'I’m not available then',
      'not-offered': 'Not something I offer',
      'fully-booked': 'Fully booked this week',
      other: 'Other',
    }),
    MESSAGE: (name) => `Message for ${firstName(name)}`,
    OPTIONAL: '(optional)',
    HINT: (name) => `${firstName(name)} will see this. A short note on why helps.`,
    PLACEHOLDER: (name) =>
      `e.g. “So sorry ${firstName(name)}, I’m travelling that day — would love to chat another time!”`,
    COUNT: (length, max) => `${length} / ${max}`,
    SEND_LINK: (name) => `Send my booking link so ${firstName(name)} can pick another time`,
    SEND_LINK_HINT: `They’ll see your open times for the next ${CALLS_CONFIG.BOOKING_LINK_DAYS} days.`,
    REFUND: (name, price) =>
      `${firstName(name)} gets ${price} back automatically. The slot opens up for others.`,
    CANCEL: 'Cancel',
    CONFIRM: 'Decline request',
  }),

  CANCEL: Object.freeze({
    TITLE_ONE: (name) => `Cancel your call with ${firstName(name)}?`,
    TITLE_ALL: (count) => `Cancel all ${count} upcoming ${plural(count, 'call', 'calls')}?`,
    BODY_ONE: (name, price) =>
      `${firstName(name)} is told right away and gets ${price} back automatically.`,
    BODY_ALL: 'Everyone is told right away and refunded automatically.',
    KEEP: 'Keep',
    CONFIRM_ONE: 'Cancel call',
    CONFIRM_ALL: 'Cancel all',
  }),

  TOASTS: Object.freeze({
    DECLINED: (name, price) => `Request declined · ${firstName(name)} is refunded ${price}`,
    UNDO: 'Undo',
    ACCEPTED: (name, when) => `Call booked with ${firstName(name)} · ${when}`,
    SLOT_TAKEN: (count) =>
      ` · ${count} other ${plural(count, 'request', 'requests')} for this time declined and refunded`,
    CANCELLED: (count) =>
      `${count} ${plural(count, 'call', 'calls')} cancelled · refunds are on their way`,
  }),

  NOTIFY: Object.freeze({
    LABEL: 'Call reminder',
    SOON_KICKER: (minutes) => `Starts in ${minutes} min`,
    SOON_TITLE: (name) => `Your call with ${firstName(name)} is coming up`,
    LIVE_KICKER: 'Live now',
    LIVE_TITLE: (name) => `${firstName(name)} is waiting — your call has started`,
    SNOOZE: `Remind me in ${CALLS_CONFIG.SNOOZE_MINUTES} min`,
    OPEN_LOBBY: 'Open lobby',
    DISMISS: 'Dismiss',
    JOIN_NOW: 'Join now',
    CLOSE: 'Close reminder',
  }),
});
