import { ClockIcon, MoreHorizontalIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS, Menu, MENU_ITEM_TONES } from '@/components/ui';
import {
  CallCountdown,
  CallSection,
  DateTile,
  LiveDot,
  StatusChip,
  STATUS_CHIP_SIZES,
  STATUS_CHIP_TONES,
  UpcomingCallRow,
} from '../components';

import { CALLS_COPY as COPY } from '../copy';
import { CALL_PHASES, getCallPhase, selectUpcomingCalls, useCallsState } from '../state';
import { CallJoinButton } from './CallJoinButton';
import { renderModeIcon } from './callModeIcons';
import { formatTimeUntil, formatUpcomingMeta, getDateTile, personInitials } from './callsViewModel';

const UPCOMING_MENU_ACTIONS = Object.freeze({
  DETAILS: 'details',
  CANCEL: 'cancel',
  CANCEL_ALL: 'cancelAll',
});

const MENU_ITEMS = Object.freeze([
  { id: UPCOMING_MENU_ACTIONS.DETAILS, label: COPY.UPCOMING.MENU.DETAILS },
  {
    id: UPCOMING_MENU_ACTIONS.CANCEL,
    label: COPY.UPCOMING.MENU.CANCEL,
    tone: MENU_ITEM_TONES.DANGER,
  },
  {
    id: UPCOMING_MENU_ACTIONS.CANCEL_ALL,
    label: COPY.UPCOMING.MENU.CANCEL_ALL,
    tone: MENU_ITEM_TONES.DANGER,
  },
]);

/** Status and actions of a row by phase: countdown, join window, live (C1, C48, C50). */
function renderPhase({ call, phase, isToday, now, onJoin, onDetails }) {
  if (phase === CALL_PHASES.LIVE) {
    return {
      status: (
        <StatusChip tone={STATUS_CHIP_TONES.LIVE} size={STATUS_CHIP_SIZES.MD} icon={<LiveDot />}>
          {COPY.UPCOMING.LIVE}
        </StatusChip>
      ),
      actions: <CallJoinButton phase={phase} label={COPY.UPCOMING.JOIN_NOW} onJoin={onJoin} />,
    };
  }
  const startsIn = COPY.UPCOMING.STARTS_IN(formatTimeUntil(call, now));
  if (phase === CALL_PHASES.JOIN_OPEN) {
    return {
      status: (
        <StatusChip
          tone={STATUS_CHIP_TONES.READY}
          icon={<ClockIcon className="size-3" />}
          size={STATUS_CHIP_SIZES.LG}
        >
          {startsIn}
        </StatusChip>
      ),
      actions: <CallJoinButton phase={phase} label={COPY.UPCOMING.JOIN} onJoin={onJoin} />,
    };
  }
  if (isToday) {
    return {
      status: <CallCountdown>{startsIn}</CallCountdown>,
    };
  }
  return {
    actions: (
      <Button variant={BUTTON_VARIANTS.PLAIN} size={BUTTON_SIZES.XS} onClick={onDetails}>
        {COPY.UPCOMING.DETAILS}
      </Button>
    ),
  };
}

/**
 * Booked calls that have not ended, with join buttons once their window opens (C1, C48–C50).
 * @param {object} props
 * @param {number} props.now
 * @param {(callId: string) => void} props.onDetails
 * @param {(callIds: string[]) => void} props.onCancel
 * @param {(callId: string) => void} props.onJoin
 */
export function UpcomingCallsContainer({ now, onDetails, onCancel, onJoin }) {
  const calls = useCallsState((state) => selectUpcomingCalls(state, now));

  const handleMenu = (call) => (action) => {
    if (action === UPCOMING_MENU_ACTIONS.DETAILS) onDetails(call.id);
    if (action === UPCOMING_MENU_ACTIONS.CANCEL) onCancel([call.id]);
    if (action === UPCOMING_MENU_ACTIONS.CANCEL_ALL) onCancel(calls.map((item) => item.id));
  };

  return (
    <CallSection
      title={COPY.UPCOMING.TITLE}
      count={calls.length}
      emptyLabel={COPY.UPCOMING.EMPTY}
      isBoxed
    >
      {calls.map((call) => {
        const tile = getDateTile(call, now);
        const { status, actions } = renderPhase({
          call,
          phase: getCallPhase(call, now),
          isToday: tile.isToday,
          now,
          onJoin: () => onJoin(call.id),
          onDetails: () => onDetails(call.id),
        });
        return (
          <UpcomingCallRow
            key={call.id}
            dateTile={
              <DateTile
                weekday={tile.isToday ? COPY.TODAY : tile.weekday}
                day={tile.day}
                isToday={tile.isToday}
              />
            }
            name={call.person.name}
            initials={personInitials(call)}
            modeIcon={renderModeIcon(call.mode)}
            meta={formatUpcomingMeta(call)}
            status={status}
            actions={actions}
            menu={
              <Menu
                label={COPY.UPCOMING.MORE(call.person.name)}
                icon={<MoreHorizontalIcon />}
                items={MENU_ITEMS}
                onSelect={handleMenu(call)}
              />
            }
          />
        );
      })}
    </CallSection>
  );
}
