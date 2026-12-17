import { CALLS_COPY as COPY } from '../copy';
import { formatCallWhen, formatPrice } from './callsViewModel';
import { useCallCommands } from './useCallCommands';
import { useCallsToast } from './useCallsToast';

/**
 * Call changes that end in a toast: accepted, declined with Undo (C32), cancelled.
 * Failures show the error toast.
 */
export function useCallActionsWithToast() {
  const { accept, undoDecline } = useCallCommands();
  const { toast, show, showError, hide } = useCallsToast();

  /** @returns {Promise<boolean>} whether the request was accepted */
  const acceptRequest = async (call) => {
    const result = await accept(call.id);
    if (!result.ok) {
      showError(COPY.ERROR);
      return false;
    }
    const declined = result.data.calls.length - 1;
    const slotTaken = declined ? COPY.TOASTS.SLOT_TAKEN(declined) : '';
    show(COPY.TOASTS.ACCEPTED(call.person.name, formatCallWhen(call)) + slotTaken);
    return true;
  };

  const confirmDeclined = (call) =>
    show(COPY.TOASTS.DECLINED(call.person.name, formatPrice(call)), {
      label: COPY.TOASTS.UNDO,
      onClick: async () => {
        hide();
        const result = await undoDecline(call.id);
        if (!result.ok) showError(COPY.ERROR);
      },
    });

  const confirmCancelled = (count) => show(COPY.TOASTS.CANCELLED(count));

  return { toast, acceptRequest, confirmDeclined, confirmCancelled };
}
