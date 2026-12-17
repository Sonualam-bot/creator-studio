import { useState } from 'react';
import { CALLS_CONFIG, DECLINE_REASON_IDS } from '@/config';
import { DeclineRequestDialog } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { selectCallById, selectIsCallBusy, useCallsState } from '../state';
import { formatDeclineSummary, formatPrice } from './callsViewModel';
import { useCallCommands } from './useCallCommands';

const [DEFAULT_REASON] = DECLINE_REASON_IDS;
const REASONS = DECLINE_REASON_IDS.map((id) => ({ id, label: COPY.DECLINE.REASONS[id] }));
const INITIAL_ANSWER = Object.freeze({
  reason: DEFAULT_REASON,
  message: '',
  sendBookingLink: true,
});

/**
 * Decline dialog for one request (C36). Mount it with `key={callId}` so each request starts with
 * a fresh answer.
 * @param {object} props
 * @param {string} props.callId
 * @param {() => void} props.onClose
 * @param {(call: object) => void} props.onDeclined
 */
export function DeclineRequestContainer({ callId, onClose, onDeclined }) {
  const call = useCallsState((state) => selectCallById(state, callId));
  const isSubmitting = useCallsState((state) => selectIsCallBusy(state, callId));
  const { decline } = useCallCommands();
  const [answer, setAnswer] = useState(INITIAL_ANSWER);
  const [hasError, setHasError] = useState(false);
  if (!call) return null;

  const { name } = call.person;
  const confirm = async () => {
    setHasError(false);
    const result = await decline(callId, answer);
    if (result.ok) onDeclined(call);
    else setHasError(true);
  };

  return (
    <DeclineRequestDialog
      isOpen
      copy={{
        title: COPY.DECLINE.TITLE(name),
        summary: formatDeclineSummary(call),
        close: COPY.DECLINE.CLOSE,
        reason: COPY.DECLINE.REASON,
        messageLabel: COPY.DECLINE.MESSAGE(name),
        optional: COPY.DECLINE.OPTIONAL,
        messageHint: COPY.DECLINE.HINT(name),
        placeholder: COPY.DECLINE.PLACEHOLDER(name),
        formatCount: COPY.DECLINE.COUNT,
        sendLink: COPY.DECLINE.SEND_LINK(name),
        sendLinkHint: COPY.DECLINE.SEND_LINK_HINT,
        refund: COPY.DECLINE.REFUND(name, formatPrice(call)),
        cancel: COPY.DECLINE.CANCEL,
        confirm: COPY.DECLINE.CONFIRM,
      }}
      reasons={REASONS}
      value={answer}
      onChange={(patch) => setAnswer((current) => ({ ...current, ...patch }))}
      maxMessageLength={CALLS_CONFIG.DECLINE_MESSAGE_MAX_LENGTH}
      isSubmitting={isSubmitting}
      error={hasError ? COPY.ERROR : undefined}
      onCancel={onClose}
      onConfirm={confirm}
    />
  );
}
