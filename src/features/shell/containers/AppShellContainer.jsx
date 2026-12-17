import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { AppShell } from '@/components/layout';
import { ROUTES, SIDEBAR_SECTIONS } from '@/config';
import { selectSessionUser, useAuthActions, useAuthState } from '@/features/auth';
import { Sidebar, SidebarNav, UserCard, WebsiteLinkCard } from '../components';
import { SHELL_COPY } from '../copy';
import { selectNavCounts, useShellActions, useShellState } from '../state';
import { renderNavIcon } from './navIcons';
import { getActiveNavItemId, getCreatorSummary } from './shellViewModel';

/** Placeholder while signing out, before RequireAuth redirects. */
const SIGNED_OUT_USER = Object.freeze({
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  avatarUrl: null,
});

/** Signed-in app frame (sidebar from frames C0/C5) around the current page. */
export function AppShellContainer() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = useAuthState(selectSessionUser) ?? SIGNED_OUT_USER;
  const { signOut } = useAuthActions();
  const navCounts = useShellState(selectNavCounts);
  const { loadCounts } = useShellActions();

  useEffect(() => {
    loadCounts();
  }, [loadCounts]);

  const creator = getCreatorSummary(user);

  const handleSignOut = async () => {
    await signOut();
    navigate(ROUTES.AUTH.SIGN_IN, { replace: true });
  };

  return (
    <AppShell
      sidebar={
        <Sidebar
          brand={SHELL_COPY.BRAND}
          websiteCard={
            <WebsiteLinkCard
              heading={SHELL_COPY.YOUR_WEBSITE}
              url={creator.siteUrl}
              initials={creator.initials}
              avatarUrl={creator.avatarUrl}
              openLabel={SHELL_COPY.OPEN_WEBSITE}
            />
          }
          nav={
            <SidebarNav
              label={SHELL_COPY.NAV_LABEL}
              sections={SIDEBAR_SECTIONS}
              activeItemId={getActiveNavItemId(pathname)}
              badgeCounts={navCounts}
              badgeLabel={SHELL_COPY.BADGE_LABEL}
              renderIcon={renderNavIcon}
              onNavigate={navigate}
            />
          }
          account={
            <UserCard
              name={creator.name}
              detail={creator.detail}
              initials={creator.initials}
              avatarUrl={creator.avatarUrl}
              menuLabel={SHELL_COPY.ACCOUNT_MENU}
              signOutLabel={SHELL_COPY.SIGN_OUT}
              onSignOut={handleSignOut}
            />
          }
        />
      }
    >
      <Outlet />
    </AppShell>
  );
}
