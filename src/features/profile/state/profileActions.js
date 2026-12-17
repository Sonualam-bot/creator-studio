import { profileService } from '@/services/profile';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';

export const PROFILE_ACTIONS = Object.freeze({
  REQUEST_ERROR_CLEARED: 'profile/requestErrorCleared',
});

/** Async operations tracked in state.requests, keyed by request name. */
export const PROFILE_OPERATIONS = Object.freeze({
  checkUsername: createAsyncActionTypes('profile/checkUsername'),
  uploadAvatar: createAsyncActionTypes('profile/uploadAvatar'),
  saveProfile: createAsyncActionTypes('profile/saveProfile'),
});

/**
 * Action functions for the profile feature. Async ones resolve to { ok, data | error }.
 * @param {{ dispatch: Function, getState: Function }} api
 */
export function createProfileActions({ dispatch, getState }) {
  const run = (operation, task, meta) =>
    runAsyncAction({ dispatch, types: PROFILE_OPERATIONS[operation], task, meta });

  return {
    clearRequestError: (operation) =>
      dispatch({ type: PROFILE_ACTIONS.REQUEST_ERROR_CLEARED, payload: operation }),

    /**
     * @param {{ userId: string, username: string, firstName: string, lastName: string }} params
     *        names let the service suggest alternatives when the username is taken
     */
    checkUsername: (params) =>
      run('checkUsername', () => profileService.checkUsername(params), {
        username: params.username,
      }),

    /** @param {{ dataUrl: string, fileName: string }} image  the cropped avatar */
    uploadAvatar: (image) => run('uploadAvatar', () => profileService.uploadAvatar(image)),

    /** Saves the profile with the uploaded avatar from state. */
    saveProfile: ({ userId, firstName, lastName, username }) =>
      run(
        'saveProfile',
        () =>
          profileService.saveProfile({
            userId,
            firstName,
            lastName,
            username,
            avatarUrl: getState().avatarUrl,
          }),
        { username },
      ),
  };
}
