export const SETTINGS_CARD_SIZES = Object.freeze({ LG: 'lg', MD: 'md' });

/** Card padding by size: the weekly hours card is roomier than the side cards. */
export const SETTINGS_CARD_PADDING_CLASSES = Object.freeze({
  [SETTINGS_CARD_SIZES.LG]: 'p-6 pt-5.75',
  [SETTINGS_CARD_SIZES.MD]: 'p-4.75 pt-4.25',
});
export const SETTINGS_CARD_TITLE_CLASSES = Object.freeze({
  [SETTINGS_CARD_SIZES.LG]: 'text-base',
  [SETTINGS_CARD_SIZES.MD]: 'text-body',
});
export const SETTINGS_CARD_BODY_CLASSES = Object.freeze({
  [SETTINGS_CARD_SIZES.LG]: 'mt-0.5 text-caption leading-4.5',
  [SETTINGS_CARD_SIZES.MD]: 'mt-2.75 text-xs',
});
