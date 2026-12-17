import { createService } from '@/services/createService';
import { websiteHttpAdapter } from './website.http';
import { websiteMockAdapter } from './website.mock';

/**
 * Website service contract:
 *   saveTheme({ userId, color, font }) → { theme: { color, font } }
 */
export const websiteService = createService({ mock: websiteMockAdapter, http: websiteHttpAdapter });
