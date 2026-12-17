import { useEffect, useRef } from 'react';
import { VALIDATION_CONFIG } from '@/config';
import { useDebouncedValue, useField } from '@/hooks';
import { PROFILE_ERRORS } from '@/utils/constants';
import { normalizeUsername } from '@/utils/formatters';
import { validateUsername } from '@/utils/validators';
import {
  selectUsernameStatus,
  selectUsernameSuggestions,
  useProfileActions,
  useProfileState,
  USERNAME_STATUS,
} from '../state';

/**
 * Username field that normalises input and checks availability once typing pauses.
 * @param {{ userId: string, firstName: string, lastName: string }} context
 *        names are sent with the check so the service can suggest alternatives
 */
export function useUsernameField({ userId, firstName, lastName }) {
  const field = useField({ validate: validateUsername });
  const { checkUsername } = useProfileActions();
  const debouncedUsername = useDebouncedValue(
    field.value,
    VALIDATION_CONFIG.USERNAME.AVAILABILITY_DEBOUNCE_MS,
  );
  const status = useProfileState(selectUsernameStatus(field.value));
  const suggestions = useProfileState(selectUsernameSuggestions(field.value));

  // Latest names without re-running the check every time a name changes.
  const contextRef = useRef({ userId, firstName, lastName });
  useEffect(() => {
    contextRef.current = { userId, firstName, lastName };
  });

  useEffect(() => {
    if (!debouncedUsername || validateUsername(debouncedUsername)) return;
    checkUsername({ ...contextRef.current, username: debouncedUsername });
  }, [debouncedUsername, checkUsername]);

  const isTaken = status === USERNAME_STATUS.TAKEN;

  return {
    value: field.value,
    /** Format is valid; availability aside. Continue stays enabled when taken (frame 3f). */
    isFormatValid: field.isValid,
    isValid: field.isValid && !isTaken,
    errorCode: field.visibleErrorCode ?? (isTaken ? PROFILE_ERRORS.USERNAME_TAKEN : null),
    isTaken,
    suggestions,
    touch: field.touch,
    onBlur: field.onBlur,
    onChange: (event) => field.setValue(normalizeUsername(event.target.value)),
    selectSuggestion: (suggestion) => field.setValue(suggestion),
  };
}
