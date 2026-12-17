export const BOOKINGS_HOME_COPY = Object.freeze({
  TITLE: 'Bookings',
  SUBTITLE: 'Get booked for 1:1 calls by fans and brands.',
  LOADING: 'Loading bookings…',
  LOAD_ERROR: 'We couldn’t load your bookings.',
  RETRY: 'Try again',
  HERO: Object.freeze({
    KICKER: 'Bookings · 1:1 calls',
    HEADLINE: Object.freeze(['Get paid for your time,', 'and let brands come to you']),
    BODY: 'Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.',
    CTA: 'Set up bookings',
    FOOTNOTE: 'Takes about 3 minutes. Nothing goes live until you share your link.',
    PREVIEW_LABEL: 'Example: a fan requests a paid video call and a brand asks for a collab call',
  }),
  CHECKLIST: Object.freeze({
    HEADING: 'Get started · 2 steps, 1 optional',
    PROGRESS: (done, total) => `${done} of ${total} done`,
    OPTIONAL: 'Optional',
    DONE: 'Done',
  }),
  STEPS: Object.freeze({
    HOURS: Object.freeze({
      TITLE: 'Set your hours & prices',
      BODY: 'Pick when people can book you and what each call costs — all on one page.',
      CTA: 'Set hours & prices',
      CTA_DONE: 'Edit hours & prices',
    }),
    AI_AGENT: Object.freeze({
      TITLE: 'Let AI take brand calls',
      BODY: 'Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.',
    }),
  }),
});

/** Sample request in the hero illustration. */
export const HERO_SAMPLE = Object.freeze({
  NAME: 'Priya Sharma',
  INITIAL: 'P',
  DETAIL: 'Video · 30 min · Thu 4:00 PM',
  PRICE: '₹1,500',
  DECLINE: 'Decline',
  ACCEPT: 'Accept',
  BRAND_REQUEST: 'Nike wants a collab call',
});
