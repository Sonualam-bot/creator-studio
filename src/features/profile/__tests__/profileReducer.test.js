import { PROFILE_ERRORS } from '@/utils/constants';
import {
  initialProfileState,
  PROFILE_OPERATIONS,
  profileReducer,
  selectUsernameStatus,
  selectUsernameSuggestions,
  USERNAME_STATUS,
} from '../state';

const reduce = (...actions) => actions.reduce(profileReducer, initialProfileState);
const { checkUsername, uploadAvatar, saveProfile } = PROFILE_OPERATIONS;

describe('profileReducer and selectors', () => {
  it('reports only the username being checked as checking', () => {
    const state = reduce({ type: checkUsername.REQUEST, meta: { username: 'aanya' } });
    expect(selectUsernameStatus('aanya')(state)).toBe(USERNAME_STATUS.CHECKING);
    expect(selectUsernameStatus('aanya.k')(state)).toBe(USERNAME_STATUS.UNKNOWN);
  });

  it('ignores a late answer for an older username', () => {
    const answer = (username, available) => ({
      type: checkUsername.SUCCESS,
      payload: { username, available, suggestions: [] },
      meta: { username },
    });
    const state = reduce(
      { type: checkUsername.REQUEST, meta: { username: 'ab' } },
      { type: checkUsername.REQUEST, meta: { username: 'abc' } },
      answer('abc', false),
      answer('ab', true),
    );
    expect(selectUsernameStatus('abc')(state)).toBe(USERNAME_STATUS.TAKEN);
  });

  it('only applies an availability answer to the username it was for', () => {
    const state = reduce(
      { type: checkUsername.REQUEST, meta: { username: 'aanya' } },
      {
        type: checkUsername.SUCCESS,
        payload: { username: 'aanya', available: false, suggestions: ['aanya_k'] },
        meta: { username: 'aanya' },
      },
    );
    expect(selectUsernameStatus('aanya')(state)).toBe(USERNAME_STATUS.TAKEN);
    expect(selectUsernameSuggestions('aanya')(state)).toEqual(['aanya_k']);
    expect(selectUsernameStatus('aanya.k')(state)).toBe(USERNAME_STATUS.UNKNOWN);
    expect(selectUsernameSuggestions('aanya.k')(state)).toEqual([]);
  });

  it('stores the uploaded avatar URL', () => {
    const state = reduce({ type: uploadAvatar.SUCCESS, payload: { url: 'data:ok' } });
    expect(state.avatarUrl).toBe('data:ok');
  });

  it('turns a taken-username save error into a TAKEN status with suggestions', () => {
    const state = reduce({
      type: saveProfile.FAILURE,
      payload: { code: PROFILE_ERRORS.USERNAME_TAKEN, details: { suggestions: ['itsaanya'] } },
      meta: { username: 'aanya' },
    });
    expect(selectUsernameStatus('aanya')(state)).toBe(USERNAME_STATUS.TAKEN);
    expect(selectUsernameSuggestions('aanya')(state)).toEqual(['itsaanya']);
  });
});
