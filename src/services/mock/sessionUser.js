/**
 * The public shape of a user inside a session. Shared by the auth and profile mocks so the
 * password and other stored fields never leak into the client session.
 */
export const toSessionUser = (user) => ({
  id: user.id,
  email: user.email,
  phone: user.phone,
  profileComplete: Boolean(user.profileComplete),
  firstName: user.firstName ?? '',
  lastName: user.lastName ?? '',
  username: user.username ?? '',
  avatarUrl: user.avatarUrl ?? null,
});
