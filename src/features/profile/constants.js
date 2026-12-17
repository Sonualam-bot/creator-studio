/** Errors raised by the profile form itself (not by validators or the service). */
export const PROFILE_FORM_ERRORS = Object.freeze({
  AVATAR_REQUIRED: 'AVATAR_REQUIRED',
});

/** What the crop dialog shows: the cropper, or the upload-failed panel (frame 3f). */
export const CROP_DIALOG_STAGES = Object.freeze({
  CROP: 'crop',
  FAILED: 'failed',
});
