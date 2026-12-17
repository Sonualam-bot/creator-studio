import { useLocation, useNavigate } from 'react-router';
import { VideoIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { BOOKINGS_CONFIG, CALLS_CONFIG, toCallLobbyPath } from '@/config';
import { useNow } from '@/hooks';
import { addMinutes } from '@/utils/time';
import { CallNotification } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { CALL_PHASES, selectCallNotification, useCallsActions, useCallsState } from '../state';
import { formatReminderMeta, personInitials } from './callsViewModel';
import { useCallsLoader } from './useCallsLoader';

/**
 * Reminder for the next call on every signed-in page: when its join window opens (C51) and when
 * it starts (C51b). Hidden in that call's lobby.
 */
export function CallNotificationContainer() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const now = useNow(CALLS_CONFIG.CLOCK_TICK_MS);
  useCallsLoader();
  const notification = useCallsState((state) => selectCallNotification(state, now));
  const { dismissNotification, snoozeNotification } = useCallsActions();

  if (!notification) return null;
  const { call, phase } = notification;
  const lobbyPath = toCallLobbyPath(call.id);
  if (pathname === lobbyPath) return null;

  const isLive = phase === CALL_PHASES.LIVE;
  const dismiss = () => dismissNotification({ callId: call.id, phase });
  const openLobby = () => {
    dismiss();
    navigate(lobbyPath);
  };
  const button = { size: BUTTON_SIZES.XS };

  return (
    <CallNotification
      label={COPY.NOTIFY.LABEL}
      kicker={
        isLive
          ? COPY.NOTIFY.LIVE_KICKER
          : COPY.NOTIFY.SOON_KICKER(BOOKINGS_CONFIG.JOIN_WINDOW_MINUTES)
      }
      isLive={isLive}
      title={
        isLive ? COPY.NOTIFY.LIVE_TITLE(call.person.name) : COPY.NOTIFY.SOON_TITLE(call.person.name)
      }
      meta={formatReminderMeta(call)}
      initials={personInitials(call)}
      closeLabel={COPY.NOTIFY.CLOSE}
      onClose={dismiss}
      actions={
        <>
          <Button
            {...button}
            variant={BUTTON_VARIANTS.PLAIN}
            onClick={
              isLive
                ? dismiss
                : () =>
                    snoozeNotification({
                      callId: call.id,
                      until: addMinutes(now, CALLS_CONFIG.SNOOZE_MINUTES),
                    })
            }
          >
            {isLive ? COPY.NOTIFY.DISMISS : COPY.NOTIFY.SNOOZE}
          </Button>
          <Button
            {...button}
            variant={isLive ? BUTTON_VARIANTS.DANGER : BUTTON_VARIANTS.PRIMARY}
            leadingIcon={<VideoIcon className="size-3.5" />}
            onClick={openLobby}
          >
            {isLive ? COPY.NOTIFY.JOIN_NOW : COPY.NOTIFY.OPEN_LOBBY}
          </Button>
        </>
      }
    />
  );
}
