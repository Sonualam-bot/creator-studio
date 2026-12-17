import { MOCK_TRIGGERS } from '@/config';
import { PROFILE_ERRORS } from '@/utils/constants';
import { mockDb } from '@/services/mock/mockDb';
import { profileMockAdapter } from './profile.mock';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

const [TAKEN] = MOCK_TRIGGERS.TAKEN_USERNAMES;
const NAME = { firstName: 'Aanya', lastName: 'Kapoor' };

describe('profileMockAdapter', () => {
  it('reports a taken username with the suggestions from the design', async () => {
    const result = await profileMockAdapter.checkUsername({ username: TAKEN, ...NAME });
    expect(result).toEqual({
      username: TAKEN,
      available: false,
      suggestions: ['aanya.kapoor', 'aanya_k', 'itsaanya'],
    });
  });

  it('reports a free username as available', async () => {
    const result = await profileMockAdapter.checkUsername({ username: 'aanya.k', ...NAME });
    expect(result).toMatchObject({ available: true, suggestions: [] });
  });

  it('fails uploads whose file name starts with the failure trigger', async () => {
    const fileName = `${MOCK_TRIGGERS.FAIL_UPLOAD_FILENAME_PREFIX}-photo.png`;
    await expect(
      profileMockAdapter.uploadAvatar({ dataUrl: 'data:', fileName }),
    ).rejects.toMatchObject({ code: PROFILE_ERRORS.UPLOAD_FAILED });
    await expect(
      profileMockAdapter.uploadAvatar({ dataUrl: 'data:ok', fileName: 'me.png' }),
    ).resolves.toEqual({ url: 'data:ok' });
  });

  it('saves the profile and marks it complete', async () => {
    const user = mockDb.insertUser({ id: 'u1', email: 'a@b.co', profileComplete: false });
    const result = await profileMockAdapter.saveProfile({
      userId: user.id,
      ...NAME,
      username: 'aanya.k',
      avatarUrl: 'data:ok',
    });
    expect(result.user).toMatchObject({ profileComplete: true, username: 'aanya.k' });
    expect(result.user).not.toHaveProperty('password');
  });

  it('rejects a taken username on save, with suggestions', async () => {
    await expect(
      profileMockAdapter.saveProfile({ userId: 'u1', ...NAME, username: TAKEN, avatarUrl: 'x' }),
    ).rejects.toMatchObject({
      code: PROFILE_ERRORS.USERNAME_TAKEN,
      details: { suggestions: expect.arrayContaining(['aanya.kapoor']) },
    });
  });
});
