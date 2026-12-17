import { useRef } from 'react';
import { useNavigate } from 'react-router';
import { PROFILE_CONFIG, ROUTES, VALIDATION_CONFIG } from '@/config';
import { useField } from '@/hooks';
import { PROFILE_ERRORS } from '@/utils/constants';
import { composeValidators, validateMaxLength, validateRequired } from '@/utils/validators';
import { selectSessionUser, useAuthActions, useAuthState } from '@/features/auth';
import { AvatarPicker, CropPhotoDialog, ProfileCard, ProfileForm } from '../components';
import { getProfileErrorMessage, PROFILE_COPY } from '../copy';
import { selectErrorCode, selectIsLoading, useProfileActions, useProfileState } from '../state';
import { AVATAR_LABELS, CROP_LABELS, getSubmitVariant } from './profileViewModel';
import { useAvatarUpload } from './useAvatarUpload';
import { useUsernameField } from './useUsernameField';

const validateName = composeValidators(
  validateRequired,
  validateMaxLength(VALIDATION_CONFIG.NAME.MAX_LENGTH),
);

/** Placeholder while signing out, before RequireAuth redirects; keeps the hooks below safe. */
const SIGNED_OUT_USER = Object.freeze({ id: null, firstName: '', lastName: '' });

/** Turns a useField result into TextField props. */
const toFieldProps = (field, { label, placeholder }) => ({
  label,
  placeholder,
  value: field.value,
  onChange: field.onChange,
  onBlur: field.onBlur,
  error: getProfileErrorMessage(field.visibleErrorCode),
});

/** Frame 3f: profile completion (PRO-001/PRO-002 and their error and crop states). */
export function ProfileContainer() {
  const navigate = useNavigate();
  const user = useAuthState(selectSessionUser) ?? SIGNED_OUT_USER;
  const { updateSessionUser } = useAuthActions();
  const { saveProfile } = useProfileActions();
  const isSaving = useProfileState(selectIsLoading('saveProfile'));
  const saveErrorCode = useProfileState(selectErrorCode('saveProfile'));

  const firstName = useField({ initialValue: user.firstName, validate: validateName });
  const lastName = useField({ initialValue: user.lastName, validate: validateName });
  const username = useUsernameField({
    userId: user.id,
    firstName: firstName.value,
    lastName: lastName.value,
  });
  const avatar = useAvatarUpload();
  /** The avatar picker button: where focus returns after the crop dialog closes. */
  const avatarPickerRef = useRef(null);

  const handleSubmit = async () => {
    [firstName, lastName, username].forEach((field) => field.touch());
    if (!avatar.avatarUrl) {
      avatar.requirePhoto();
      return;
    }
    if (!firstName.isValid || !lastName.isValid || !username.isValid) return;

    const result = await saveProfile({
      userId: user.id,
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      username: username.value,
    });
    if (!result.ok) return;
    updateSessionUser(result.data.user);
    navigate(ROUTES.ONBOARDING.WEBSITE, { replace: true });
  };

  const fieldsValid = firstName.isValid && lastName.isValid && username.isFormatValid;
  const canSubmit = fieldsValid && !avatar.errorCode;
  const showSaveError = saveErrorCode && saveErrorCode !== PROFILE_ERRORS.USERNAME_TAKEN;

  return (
    <>
      <ProfileCard title={PROFILE_COPY.TITLE} description={PROFILE_COPY.SUBTITLE}>
        <ProfileForm
          avatar={
            <AvatarPicker
              avatarUrl={avatar.avatarUrl}
              error={getProfileErrorMessage(avatar.errorCode)}
              accept={avatar.accept}
              onSelectFile={avatar.selectFile}
              ref={avatarPickerRef}
              labels={AVATAR_LABELS}
            />
          }
          firstName={toFieldProps(firstName, {
            label: PROFILE_COPY.FIRST_NAME_LABEL,
            placeholder: PROFILE_COPY.FIRST_NAME_PLACEHOLDER,
          })}
          lastName={toFieldProps(lastName, {
            label: PROFILE_COPY.LAST_NAME_LABEL,
            placeholder: PROFILE_COPY.LAST_NAME_PLACEHOLDER,
          })}
          username={{
            label: PROFILE_COPY.USERNAME_LABEL,
            placeholder: PROFILE_COPY.USERNAME_PLACEHOLDER,
            value: username.value,
            onChange: username.onChange,
            onBlur: username.onBlur,
            error: getProfileErrorMessage(username.errorCode),
          }}
          suggestions={{
            label: PROFILE_COPY.SUGGESTIONS_LABEL,
            items: username.isTaken ? username.suggestions : [],
            onSelect: username.selectSuggestion,
          }}
          publicUrl={PROFILE_COPY.PUBLIC_URL(username.value || PROFILE_COPY.USERNAME_URL_FALLBACK)}
          formError={showSaveError ? getProfileErrorMessage(saveErrorCode) : null}
          form={{
            onSubmit: handleSubmit,
            submitLabel: PROFILE_COPY.CONTINUE,
            canSubmit,
            submitVariant: getSubmitVariant({ fieldsValid, canSubmit, avatar, username }),
            isSubmitting: isSaving,
          }}
        />
      </ProfileCard>

      <CropPhotoDialog
        {...avatar.dialog}
        returnFocusRef={avatarPickerRef}
        config={PROFILE_CONFIG.AVATAR}
        labels={CROP_LABELS}
      />
    </>
  );
}
