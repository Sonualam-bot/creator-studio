export const PROFILE_CONFIG = Object.freeze({
  /** Public profile URL prefix shown under the username field. */
  PUBLIC_URL_BASE: 'creators.app',
  USERNAME_SUGGESTION_COUNT: 3,
  AVATAR: Object.freeze({
    /** Recommended minimum source size, shown as a hint in the crop dialog. */
    RECOMMENDED_MIN_PX: 300,
    /** Edge length of the saved, cropped avatar. */
    OUTPUT_SIZE_PX: 400,
    OUTPUT_MIME_TYPE: 'image/jpeg',
    OUTPUT_QUALITY: 0.9,
    /** Crop circle diameter relative to the crop viewport (measured from frame 3f crop). */
    CROP_CIRCLE_RATIO: 0.75,
    ZOOM_MIN: 1,
    ZOOM_MAX: 3,
    ZOOM_STEP: 0.01,
    /** Pixels moved per arrow-key press when panning the image with the keyboard. */
    KEYBOARD_PAN_STEP_PX: 10,
  }),
});
