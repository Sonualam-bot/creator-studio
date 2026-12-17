import { MEDIA_LAYOUTS } from '@/config';

/**
 * Sample content for the website preview (3g). The creator's own name, avatar and username are
 * filled in by the container; everything here is placeholder content from the design.
 */
export const SAMPLE_SITE = Object.freeze({
  nav: Object.freeze({
    tabs: Object.freeze(['Home', 'Exclusive']),
    logIn: 'Log In',
    join: 'Join',
  }),
  profile: Object.freeze({
    bio: 'Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time',
    seeMore: 'see more',
    primaryAction: 'Send Enquiry',
    secondaryAction: 'Connect',
  }),
  highlights: Object.freeze({
    title: 'Highlights',
    items: Object.freeze(['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']),
  }),
  feed: Object.freeze({
    filters: Object.freeze(['All', 'Members Only', 'Public']),
    title: 'Recent',
    pinnedLabel: 'Pinned',
    seeMore: 'see more',
    posts: Object.freeze([
      Object.freeze({
        id: 'market-haul',
        pinned: true,
        time: '1h ago',
        media: Object.freeze({ layout: MEDIA_LAYOUTS.MOSAIC_FIVE, more: '+3' }),
        caption: 'Sunday market haul + what’s in my studio bag this week',
      }),
      Object.freeze({
        id: 'first-year',
        time: '2h ago',
        text: 'Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the…',
      }),
      Object.freeze({
        id: 'studio-shoot',
        time: '5h ago',
        media: Object.freeze({ layout: MEDIA_LAYOUTS.MOSAIC_THREE }),
        caption: 'Studio shoot',
      }),
      Object.freeze({
        id: 'morning-pages',
        time: '18h ago',
        text: 'Morning pages, day 30. The habit that stuck when nothing else did.',
      }),
    ]),
  }),
  event: Object.freeze({
    badge: 'Upcoming event',
    title: 'Live Q&A: Building a Slow Morning Routine',
    date: 'Sun, Aug 24 · 7:00 PM',
    action: 'Set Reminder',
    slides: Object.freeze(['live-qa', 'retreat', 'workshop']),
  }),
  subscriptions: Object.freeze({
    title: 'Subscriptions',
    viewAll: 'View all ›',
    action: 'Subscribe',
    plans: Object.freeze([
      Object.freeze({
        id: 'community',
        name: 'Community',
        price: '₹199',
        period: '/mo',
        perks: 'Community posts & Lives',
      }),
      Object.freeze({
        id: 'inner-circle',
        name: 'Inner Circle',
        price: '₹599',
        period: '/mo',
        perks: 'Everything + 1:1 access',
      }),
    ]),
  }),
});
