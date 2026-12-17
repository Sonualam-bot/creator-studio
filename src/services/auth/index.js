import { createService } from '@/services/createService';
import { authHttpAdapter } from './auth.http';
import { authMockAdapter } from './auth.mock';

/**
 * Auth service contract:
 *   checkAccount({ email })                      → { exists }
 *   signInWithPassword({ email, password })      → Session
 *   signUp({ email, password })                  → Session
 *   sendOtp({ phone })                           → { sentTo }
 *   verifyOtp({ phone, code })                   → Session
 *   requestPasswordReset({ email })              → { sentTo }
 *   signInWithProvider({ provider })             → Session
 *   signOut()                                    → { ok }
 * Session = { token, user: SessionUser }
 * SessionUser = { id, email, phone, profileComplete, firstName, lastName, username, avatarUrl }
 */
export const authService = createService({ mock: authMockAdapter, http: authHttpAdapter });
