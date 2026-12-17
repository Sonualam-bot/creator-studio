import { BOOKINGS_CONFIG } from '@/config';
import { UI_COPY } from '@/utils/constants';
import { AVAILABILITY_SECTIONS } from './state/availabilitySelectors';

const followers = new Intl.NumberFormat().format(BOOKINGS_CONFIG.BARTER_FOLLOWER_LIMIT);

/** "Mon, Wed and Fri" */
const listNames = (names) =>
  names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? '');

export const AVAILABILITY_COPY = Object.freeze({
  BACK: 'Bookings',
  BACK_LABEL: 'Back to Bookings',
  TITLE: 'Availability & pricing',
  SUBTITLE: 'Set when people can book you, and what your calls cost.',
  LOADING: 'Loading your availability…',
  LOAD_ERROR: UI_COPY.GENERIC_ERROR,
  RETRY: 'Try again',
  TIMEZONE: 'Time zone',
  SAVE: 'Save availability',
  SAVING: 'Saving…',
  SAVE_ERROR: 'We couldn’t save your availability. Please try again.',
  SAVED_TOAST: 'Availability saved · Your booked calls stay as they are',
  TABS_LABEL: 'Bookings settings',
  TABS: Object.freeze({ AVAILABILITY: 'Availability', PRICING: 'Pricing' }),

  WEEKLY: Object.freeze({
    TITLE: 'Weekly hours',
    BODY: 'Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.',
    UNAVAILABLE: 'Unavailable',
    COPY: 'Copy',
    COPY_LABEL: (day) => `Copy ${day}’s hours to other days`,
    ADD: (day) => `Add hours on ${day}`,
    EDIT: (day, range) => `Edit ${day} ${range}`,
    NOTE: `Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after ${BOOKINGS_CONFIG.REQUEST_EXPIRY_HOURS}h or ${BOOKINGS_CONFIG.REQUEST_EXPIRY_BEFORE_CALL_HOURS}h before the call.`,
  }),

  SLOT_EDITOR: Object.freeze({
    LABEL: (day) => `Hours on ${day}`,
    START: 'Start time',
    END: 'End time',
    SAVE: 'Save hours',
    CANCEL: 'Cancel',
    REMOVE: 'Remove these hours',
    IN_USE: 'In use',
    HINT: 'Times already in your hours are greyed out.',
    OVERLAP: 'These hours overlap hours you already have.',
  }),

  COPY_HOURS: Object.freeze({
    TITLE: (day) => `Copy ${day}’s hours to`,
    SAME_HOURS: 'Same hours',
    TURNS_ON: 'Turns it on',
    NOTHING_TO_COPY: (days) =>
      `${listNames(days)} already ${days.length > 1 ? 'have' : 'has'} these hours — nothing to copy there.`,
    FOOTNOTE: 'Replaces the hours on the days you pick.',
    CANCEL: 'Cancel',
    CONFIRM: (days) => (days.length === 1 ? `Copy to ${days[0]}` : `Copy to ${days.length} days`),
    CONFIRM_NONE: 'Copy',
  }),

  UNAVAILABLE: Object.freeze({
    TITLE: 'Unavailable days',
    BODY: 'No one can book you on these days. If your AI agent is on, it still takes brand calls.',
    ALL_DAY: 'Unavailable all day',
    UNTITLED: 'Unavailable',
    ADD: 'Add unavailable days',
    REMOVE: (range) => `Remove unavailable days ${range}`,
  }),

  RULES: Object.freeze({
    TITLE: 'Booking rules',
    BODY: 'Recommended settings — most creators keep these.',
    BREAK: 'Break between calls',
    NOTICE: 'Notice before a booking',
    AHEAD: 'Book up to',
    RESET: 'Reset to recommended',
  }),

  BARTER: Object.freeze({
    TITLE: 'Barter collaborations',
    BODY: 'Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.',
    STATUS: `Available to you — under ${followers} Instagram followers`,
    FOOTNOTE:
      'AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.',
  }),

  ADD_DAYS: Object.freeze({
    TITLE: 'Add unavailable days',
    BODY: 'Pick the days you’re not available. No one can book you on these days.',
    CLOSE: 'Close',
    PREVIOUS_MONTH: 'Previous month',
    NEXT_MONTH: 'Next month',
    ALREADY: (range, note) => `${range} is already unavailable (${note})`,
    PICK_PROMPT: 'Pick the first and last day',
    PICK_END: 'Now pick the last day',
    SUMMARY: (range, days) => `${range} · ${days} ${days === 1 ? 'day' : 'days'} unavailable`,
    NOTE_LABEL: 'Note for yourself (optional)',
    NOTE_PLACEHOLDER: 'e.g. Travelling',
    WARNING: (count) =>
      `${count} booked ${count === 1 ? 'call falls' : 'calls fall'} on these days`,
    CALL_DETAIL: (date, time, type) => `${date} · ${time} · ${type}`,
    WARNING_BODY:
      'These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.',
    CANCEL: 'Cancel',
    CONFIRM: 'Add unavailable days',
  }),

  LEAVE: Object.freeze({
    TITLE: 'Save changes to availability?',
    BODY: (section) =>
      `You changed your ${section.label}. If you leave now, these changes won’t be saved.`,
    DISCARD: 'Discard',
    SAVE: 'Save and leave',
    STAY: 'Keep editing',
  }),

  SWITCH_TAB: Object.freeze({
    TITLE: 'Save changes to availability?',
    BODY: (section) =>
      `You changed your ${section.label}. Save ${section.pronoun} before you switch to Pricing, or ${section.pronoun === 'them' ? 'they’ll' : 'it’ll'} be lost.`,
    DISCARD: 'Discard',
    SAVE: 'Save availability',
    STAY: 'Stay on Availability',
  }),

  /** How each changed section is named in the unsaved-changes dialogs. */
  SECTIONS: Object.freeze({
    [AVAILABILITY_SECTIONS.WEEKLY_HOURS]: Object.freeze({ label: 'weekly hours', pronoun: 'them' }),
    [AVAILABILITY_SECTIONS.UNAVAILABLE_DAYS]: Object.freeze({
      label: 'unavailable days',
      pronoun: 'them',
    }),
    [AVAILABILITY_SECTIONS.BOOKING_RULES]: Object.freeze({
      label: 'booking rules',
      pronoun: 'them',
    }),
    [AVAILABILITY_SECTIONS.TIMEZONE]: Object.freeze({ label: 'time zone', pronoun: 'it' }),
  }),

  PRICING: Object.freeze({
    TITLE: 'Pricing',
    BODY: 'Call prices are coming soon. Set your hours on the Availability tab for now.',
  }),
});
