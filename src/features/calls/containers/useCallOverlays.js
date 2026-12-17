import { useState } from 'react';

/**
 * Which overlay the dashboard shows: the details panel (C23), the decline dialog (C36) or the
 * cancel dialog (C49). Opening a dialog closes the details panel it was opened from.
 */
export function useCallOverlays() {
  const [detailsCallId, setDetailsCallId] = useState(null);
  const [declineCallId, setDeclineCallId] = useState(null);
  const [cancelCallIds, setCancelCallIds] = useState(null);

  return {
    detailsCallId,
    declineCallId,
    cancelCallIds,
    openDetails: setDetailsCallId,
    closeDetails: () => setDetailsCallId(null),
    openDecline: (callId) => {
      setDetailsCallId(null);
      setDeclineCallId(callId);
    },
    closeDecline: () => setDeclineCallId(null),
    openCancel: (callIds) => {
      setDetailsCallId(null);
      setCancelCallIds(callIds);
    },
    closeCancel: () => setCancelCallIds(null),
  };
}
