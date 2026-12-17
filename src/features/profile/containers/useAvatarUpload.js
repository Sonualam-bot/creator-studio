import { useEffect, useRef, useState } from 'react';
import { PROFILE_CONFIG, VALIDATION_CONFIG } from '@/config';
import { loadImageFile, renderCroppedImage } from '@/utils/image';
import { VALIDATION_ERRORS, validateImageFile } from '@/utils/validators';
import { CROP_DIALOG_STAGES, PROFILE_FORM_ERRORS } from '../constants';
import { selectAvatarUrl, selectIsLoading, useProfileActions, useProfileState } from '../state';

const { AVATAR } = PROFILE_CONFIG;
const AVATAR_ACCEPT = VALIDATION_CONFIG.AVATAR.ACCEPTED_TYPES.join(',');
const OUTPUT = Object.freeze({
  size: AVATAR.OUTPUT_SIZE_PX,
  mimeType: AVATAR.OUTPUT_MIME_TYPE,
  quality: AVATAR.OUTPUT_QUALITY,
});

/**
 * The avatar flow: pick a file → validate → crop in a dialog → upload, with retry on failure.
 * The uploaded URL and request status live in profile state; the file being cropped, the dialog
 * stage and the picker's validation error are local to this screen.
 */
export function useAvatarUpload() {
  const { uploadAvatar, clearRequestError } = useProfileActions();
  const avatarUrl = useProfileState(selectAvatarUrl);
  const isUploading = useProfileState(selectIsLoading('uploadAvatar'));

  const [errorCode, setErrorCode] = useState(null);
  /** { src, width, height, fileName } of the image in the crop dialog; null when closed. */
  const [source, setSource] = useState(null);
  /** Stays FAILED during "Try Again", so the dialog doesn't flash back to the cropper. */
  const [stage, setStage] = useState(CROP_DIALOG_STAGES.CROP);
  /** The cropped image, kept so "Try Again" can resend it. */
  const [cropped, setCropped] = useState(null);
  const [isRendering, setIsRendering] = useState(false);

  const isSaving = isUploading || isRendering;

  // Release the object URL if the screen unmounts with the dialog open.
  const sourceUrlRef = useRef(null);
  useEffect(() => {
    sourceUrlRef.current = source?.src ?? null;
  }, [source]);
  useEffect(
    () => () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    },
    [],
  );

  const closeDialog = () => {
    if (source) URL.revokeObjectURL(source.src);
    setSource(null);
    setCropped(null);
    setStage(CROP_DIALOG_STAGES.CROP);
    clearRequestError('uploadAvatar');
  };

  const upload = async (image) => {
    const result = await uploadAvatar(image);
    if (result.ok) closeDialog();
    else setStage(CROP_DIALOG_STAGES.FAILED);
  };

  const selectFile = async (file) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      setErrorCode(validationError);
      return;
    }
    try {
      const image = await loadImageFile(file);
      setErrorCode(null);
      setStage(CROP_DIALOG_STAGES.CROP);
      setSource({ ...image, fileName: file.name });
    } catch {
      setErrorCode(VALIDATION_ERRORS.UNSUPPORTED_FILE_TYPE);
    }
  };

  const saveCrop = async (rect) => {
    setIsRendering(true);
    let image;
    try {
      image = {
        dataUrl: await renderCroppedImage(source.src, rect, OUTPUT),
        fileName: source.fileName,
      };
    } catch {
      closeDialog();
      setErrorCode(VALIDATION_ERRORS.UNSUPPORTED_FILE_TYPE);
      return;
    } finally {
      setIsRendering(false);
    }
    setCropped(image);
    await upload(image);
  };

  return {
    avatarUrl,
    errorCode,
    accept: AVATAR_ACCEPT,
    selectFile,
    /** Flag the missing photo when the form is submitted without one. */
    requirePhoto: () => setErrorCode(PROFILE_FORM_ERRORS.AVATAR_REQUIRED),
    dialog: {
      isOpen: Boolean(source),
      stage,
      image: source,
      isSaving,
      onSave: saveCrop,
      onRetry: () => cropped && upload(cropped),
      // Cancelling mid-save would revoke the image while it is still being rendered or uploaded.
      onCancel: () => !isSaving && closeDialog(),
    },
  };
}
