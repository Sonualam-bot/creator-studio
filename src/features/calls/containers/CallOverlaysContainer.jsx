import { CallDetailsContainer } from './CallDetailsContainer';
import { CancelCallsContainer } from './CancelCallsContainer';
import { DeclineRequestContainer } from './DeclineRequestContainer';

/**
 * The dashboard's overlays: details panel (C23), decline dialog (C36), cancel dialog (C49).
 * @param {object} props
 * @param {ReturnType<import('./useCallOverlays').useCallOverlays>} props.overlays
 * @param {number} props.now
 * @param {(call: object) => void} props.onAccept
 * @param {(call: object) => void} props.onDeclined
 * @param {(count: number) => void} props.onCancelled
 */
export function CallOverlaysContainer({ overlays, now, onAccept, onDeclined, onCancelled }) {
  return (
    <>
      <CallDetailsContainer
        callId={overlays.detailsCallId}
        now={now}
        onClose={overlays.closeDetails}
        onDecline={overlays.openDecline}
        onAccept={onAccept}
        onCancel={overlays.openCancel}
      />
      {overlays.declineCallId && (
        <DeclineRequestContainer
          key={overlays.declineCallId}
          callId={overlays.declineCallId}
          onClose={overlays.closeDecline}
          onDeclined={(call) => {
            overlays.closeDecline();
            onDeclined(call);
          }}
        />
      )}
      {overlays.cancelCallIds && (
        <CancelCallsContainer
          callIds={overlays.cancelCallIds}
          onClose={overlays.closeCancel}
          onCancelled={(count) => {
            overlays.closeCancel();
            onCancelled(count);
          }}
        />
      )}
    </>
  );
}
