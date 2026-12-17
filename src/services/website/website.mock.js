import { mockDb } from '@/services/mock/mockDb';
import { simulateRequest } from '@/services/mock/simulateRequest';

/** Mock implementation of the website service contract. */
export const websiteMockAdapter = Object.freeze({
  saveTheme: ({ userId, color, font }) =>
    simulateRequest(() => {
      const theme = { color, font };
      mockDb.updateUser(userId, { siteTheme: theme });
      return { theme };
    }),
});
