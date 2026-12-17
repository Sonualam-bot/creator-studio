import { BUTTON_VARIANTS } from '@/components/ui';
import { JoinOpensAt, NextCallCard } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { CALL_PHASES, getCallPhase, selectNextCall, useCallsState } from '../state';
import { CallJoinButton } from './CallJoinButton';
import {
  formatJoinOpensAt,
  formatNextCallMeta,
  formatNextCallTiming,
  personInitials,
} from './callsViewModel';

/**
 * The next booked call, joinable once its window opens (C1, C48, C50). Hidden with no calls.
 * @param {object} props
 * @param {number} props.now
 * @param {(callId: string) => void} props.onJoin
 */
export function NextCallContainer({ now, onJoin }) {
  const call = useCallsState((state) => selectNextCall(state, now));
  if (!call) return null;

  const phase = getCallPhase(call, now);
  const isLive = phase === CALL_PHASES.LIVE;
  const join = () => onJoin(call.id);
  const byPhase = {
    [CALL_PHASES.SCHEDULED]: {
      action: <JoinOpensAt>{COPY.NEXT.OPENS_AT(formatJoinOpensAt(call))}</JoinOpensAt>,
      footnote: COPY.NEXT.JOIN_HINT,
    },
    [CALL_PHASES.JOIN_OPEN]: {
      action: (
        <CallJoinButton
          phase={phase}
          label={COPY.NEXT.JOIN}
          onJoin={join}
          variant={BUTTON_VARIANTS.INVERSE}
          showIcon={false}
          fullWidth
        />
      ),
      footnote: COPY.NEXT.LOBBY_HINT(call.person.name),
    },
    [CALL_PHASES.LIVE]: {
      action: (
        <CallJoinButton
          phase={phase}
          label={COPY.NEXT.JOIN_NOW}
          onJoin={join}
          showIcon={false}
          fullWidth
        />
      ),
      footnote: COPY.NEXT.WAITING(call.person.name),
    },
  }[phase];

  return (
    <NextCallCard
      kicker={isLive ? COPY.NEXT.LIVE_KICKER : COPY.NEXT.KICKER}
      isLive={isLive}
      timing={formatNextCallTiming(call, phase, now)}
      name={call.person.name}
      initials={personInitials(call)}
      meta={formatNextCallMeta(call, now)}
      action={byPhase.action}
      footnote={byPhase.footnote}
    />
  );
}
