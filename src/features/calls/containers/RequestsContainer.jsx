import { CallSection, RequestCard } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import {
  selectBusyCallIds,
  selectClashingRequestCount,
  selectPendingRequests,
  useCallsState,
} from '../state';
import { renderModeIcon } from './callModeIcons';
import {
  formatCallWhen,
  formatModeSummary,
  formatPersonLine,
  formatPrice,
  formatRespondIn,
  personInitials,
} from './callsViewModel';

const LABELS = Object.freeze({
  viewDetails: COPY.REQUESTS.VIEW_DETAILS,
  decline: COPY.REQUESTS.DECLINE,
  accept: COPY.REQUESTS.ACCEPT,
});

/**
 * Requests that need an answer, of one kind (C1).
 * @param {object} props
 * @param {string} props.kind
 * @param {number} props.now
 * @param {string|null} props.selectedCallId  the request whose details are open
 * @param {(callId: string) => void} props.onViewDetails
 * @param {(callId: string) => void} props.onDecline
 * @param {(call: object) => void} props.onAccept
 */
export function RequestsContainer({
  kind,
  now,
  selectedCallId,
  onViewDetails,
  onDecline,
  onAccept,
}) {
  const requests = useCallsState((state) =>
    selectPendingRequests(state, now, kind).map((call) => ({
      call,
      clashes: selectClashingRequestCount(state, call, now),
    })),
  );
  const busyCallIds = useCallsState(selectBusyCallIds);

  return (
    <CallSection
      title={COPY.REQUESTS.TITLE}
      count={requests.length}
      note={COPY.REQUESTS.EXPIRY}
      emptyLabel={COPY.REQUESTS.EMPTY}
    >
      {requests.map(({ call, clashes }) => (
        <RequestCard
          key={call.id}
          name={call.person.name}
          initials={personInitials(call)}
          modeIcon={renderModeIcon(call.mode, 'size-3')}
          modeSummary={formatModeSummary(call)}
          personLine={formatPersonLine(call)}
          price={formatPrice(call)}
          respondLabel={formatRespondIn(call, now)}
          when={formatCallWhen(call)}
          clashNote={clashes ? COPY.REQUESTS.CLASH(clashes) : undefined}
          labels={{
            ...LABELS,
            viewDetailsLabel: COPY.REQUESTS.VIEW_DETAILS_LABEL(call.person.name),
          }}
          isSelected={call.id === selectedCallId}
          isBusy={busyCallIds.includes(call.id)}
          onViewDetails={() => onViewDetails(call.id)}
          onDecline={() => onDecline(call.id)}
          onAccept={() => onAccept(call)}
        />
      ))}
    </CallSection>
  );
}
