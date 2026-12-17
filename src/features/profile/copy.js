import { PROFILE_CONFIG, VALIDATION_CONFIG } from '@/config';
import { PROFILE_ERRORS, UI_COPY } from '@/utils/constants';
import { VALIDATION_ERRORS } from '@/utils/validators';
import { PROFILE_FORM_ERRORS } from './constants';

const { RECOMMENDED_MIN_PX } = PROFILE_CONFIG.AVATAR;
const { MAX_SIZE_MB } = VALIDATION_CONFIG.AVATAR;
const { MIN_LENGTH: USERNAME_MIN, MAX_LENGTH: USERNAME_MAX } = VALIDATION_CONFIG.USERNAME;
const ACCEPTED_FORMATS = 'a PNG or JPG';

/** All user-facing text for profile completion (frame 3f). Values derive from config. */
export const PROFILE_COPY = Object.freeze({
  TITLE: 'Complete your profile',
  SUBTITLE: 'This is how fans will see you.',
  FIRST_NAME_LABEL: 'First Name',
  FIRST_NAME_PLACEHOLDER: 'First name',
  LAST_NAME_LABEL: 'Last Name',
  LAST_NAME_PLACEHOLDER: 'Last name',
  USERNAME_LABEL: 'Username',
  USERNAME_PLACEHOLDER: 'Choose a username',
  USERNAME_URL_FALLBACK: 'username',
  PUBLIC_URL: (username) => `${PROFILE_CONFIG.PUBLIC_URL_BASE}/${username}`,
  SUGGESTIONS_LABEL: 'Try:',
  CONTINUE: 'Continue',

  PHOTO_INPUT_LABEL: 'Profile photo',
  UPLOAD_PHOTO: 'Upload profile photo',
  REPLACE_PHOTO: 'Replace Photo',
  PHOTO_ALT: 'Your profile photo',

  CROP_TITLE: 'Crop your photo',
  CROP_HINT: `For best results, use ${ACCEPTED_FORMATS} image at least ${RECOMMENDED_MIN_PX} × ${RECOMMENDED_MIN_PX}px.`,
  CROP_AREA_LABEL: 'Photo position. Drag, or use the arrow keys, to move the photo.',
  ZOOM_LABEL: 'Zoom',
  CANCEL: 'Cancel',
  SAVE_PHOTO: 'Save Photo',
  UPLOAD_FAILED_TITLE: 'Upload failed',
  UPLOAD_FAILED_HINT: 'Check your connection and try again.',
  TRY_AGAIN: 'Try Again',
});

/** Maps validation, form and service error codes to the messages shown in the design. */
export const PROFILE_ERROR_MESSAGES = Object.freeze({
  [VALIDATION_ERRORS.REQUIRED]: 'This field is required.',
  [VALIDATION_ERRORS.TOO_LONG]: 'This is too long.',
  [VALIDATION_ERRORS.USERNAME_TOO_SHORT]: `Username must be at least ${USERNAME_MIN} characters.`,
  [VALIDATION_ERRORS.INVALID_USERNAME]: `Use up to ${USERNAME_MAX} lowercase letters, numbers, dots or underscores.`,
  [VALIDATION_ERRORS.FILE_TOO_LARGE]: `This file is too large. Please use ${ACCEPTED_FORMATS} under ${MAX_SIZE_MB}MB.`,
  [VALIDATION_ERRORS.UNSUPPORTED_FILE_TYPE]: `This file type isn't supported. Please use ${ACCEPTED_FORMATS} under ${MAX_SIZE_MB}MB.`,
  [PROFILE_FORM_ERRORS.AVATAR_REQUIRED]: 'A profile photo is required',
  [PROFILE_ERRORS.USERNAME_TAKEN]: 'This username is already taken.',
});

/** Resolve an error code to display text; null in → null out. */
export const getProfileErrorMessage = (code) =>
  code ? (PROFILE_ERROR_MESSAGES[code] ?? UI_COPY.GENERIC_ERROR) : null;
