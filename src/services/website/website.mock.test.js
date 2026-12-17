import { SITE_COLORS, SITE_FONTS } from '@/config';
import { mockDb } from '@/services/mock/mockDb';
import { websiteMockAdapter } from './website.mock';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

describe('website mock adapter', () => {
  it('stores the chosen theme on the user', async () => {
    mockDb.insertUser({ id: 'creator-1', email: 'creator@example.com' });
    const theme = { color: SITE_COLORS.ORANGE, font: SITE_FONTS.URBANIST };

    await expect(websiteMockAdapter.saveTheme({ userId: 'creator-1', ...theme })).resolves.toEqual({
      theme,
    });
    expect(mockDb.findUserBy('id', 'creator-1').siteTheme).toEqual(theme);
  });
});
