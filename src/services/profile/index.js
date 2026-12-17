import { createService } from '@/services/createService';
import { profileHttpAdapter } from './profile.http';
import { profileMockAdapter } from './profile.mock';

/**
 * Profile service contract:
 *   checkUsername({ userId, username, firstName, lastName }) → { username, available, suggestions }
 *   uploadAvatar({ dataUrl, fileName })                      → { url }
 *   saveProfile({ userId, firstName, lastName, username, avatarUrl }) → { user: SessionUser }
 * Errors: USERNAME_TAKEN (details.suggestions), UPLOAD_FAILED.
 */
export const profileService = createService({ mock: profileMockAdapter, http: profileHttpAdapter });
