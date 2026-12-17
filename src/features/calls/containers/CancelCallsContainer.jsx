import { useState } from 'react';
import { CancelCallsDialog } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { selectCallById, useCallsState } from '../state';
import { formatPrice } from './callsViewModel';
import { useCallCommands } from './useCallCommands';

/**
 * Confirm cancelling one booked call or several (C49).
 * @param {object} props
 * @param {string[]} props.callIds
 * @param {() => void} props.onClose
 * @param {(count: number) => void} props.onCancelled
 */
export function CancelCallsContainer({ callIds, onClose, onCancelled }) {
  const [firstId] = callIds;
  const first = useCallsState((state) => selectCallById(state, firstId));
  const { cancel } = useCallCommands();
  const [status, setStatus] = useState({ isSubmitting: false, hasError: false });
  if (!first) return null;

  const isOne = callIds.length === 1;
  const confirm = async () => {
    setStatus({ isSubmitting: true, hasError: false });
    const result = await cancel(callIds);
    setStatus({ isSubmitting: false, hasError: !result.ok });
    if (result.ok) onCancelled(callIds.length);
  };

  return (
    <CancelCallsDialog
      isOpen
      title={
        isOne ? COPY.CANCEL.TITLE_ONE(first.person.name) : COPY.CANCEL.TITLE_ALL(callIds.length)
      }
      body={
        isOne ? COPY.CANCEL.BODY_ONE(first.person.name, formatPrice(first)) : COPY.CANCEL.BODY_ALL
      }
      keepLabel={COPY.CANCEL.KEEP}
      confirmLabel={isOne ? COPY.CANCEL.CONFIRM_ONE : COPY.CANCEL.CONFIRM_ALL}
      isSubmitting={status.isSubmitting}
      error={status.hasError ? COPY.ERROR : undefined}
      onKeep={onClose}
      onConfirm={confirm}
    />
  );
}
