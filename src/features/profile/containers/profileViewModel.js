import { BUTTON_VARIANTS } from '@/components/ui';
import { PROFILE_COPY } from '../copy';

/** Static view data for ProfileContainer: copy grouped per component, and Continue's look. */
export const AVATAR_LABELS = Object.freeze({
  input: PROFILE_COPY.PHOTO_INPUT_LABEL,
  upload: PROFILE_COPY.UPLOAD_PHOTO,
  replace: PROFILE_COPY.REPLACE_PHOTO,
  photoAlt: PROFILE_COPY.PHOTO_ALT,
});

export const CROP_LABELS = Object.freeze({
  title: PROFILE_COPY.CROP_TITLE,
  hint: PROFILE_COPY.CROP_HINT,
  failedTitle: PROFILE_COPY.UPLOAD_FAILED_TITLE,
  failedHint: PROFILE_COPY.UPLOAD_FAILED_HINT,
  cropArea: PROFILE_COPY.CROP_AREA_LABEL,
  zoom: PROFILE_COPY.ZOOM_LABEL,
  cancel: PROFILE_COPY.CANCEL,
  save: PROFILE_COPY.SAVE_PHOTO,
  retry: PROFILE_COPY.TRY_AGAIN,
});

/**
 * Continue's look in each 3f frame: grey when fields are incomplete (PRO-001), dark grey when a
 * photo error blocks it (1-1680, 1-1704), purple when everything is ready (PRO-002), black otherwise.
 */
export function getSubmitVariant({ fieldsValid, canSubmit, avatar, username }) {
  if (fieldsValid && !canSubmit) return BUTTON_VARIANTS.BLOCKED;
  if (canSubmit && avatar.avatarUrl && username.isValid) return BUTTON_VARIANTS.BRAND;
  return BUTTON_VARIANTS.PRIMARY;
}
