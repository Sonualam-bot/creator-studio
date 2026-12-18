import { CalendarIcon, ClockIcon, WalletIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { CALL_STATUS } from '@/config';
import { isOpenRequest } from '@/utils/calls';
import { CallDetailsPanel, DetailRow, StatusChip, STATUS_CHIP_TONES } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import {
  selectCallById,
  selectClashingRequestCount,
  selectIsCallBusy,
  useCallsState,
} from '../state';
import { renderModeIcon } from './callModeIcons';
import {
  formatBookingHistory,
  formatCallKind,
  formatCallWhen,
  formatMemberLine,
  formatPrice,
  formatRespondIn,
  personInitials,
} from './callsViewModel';

/**
 * Details of one call in a side panel (C23). Requests can be answered from here; booked calls
 * can be cancelled. A request that expires while the panel is open becomes read-only.
 * @param {object} props
 * @param {string|null} props.callId  open while set
 * @param {number} props.now
 * @param {() => void} props.onClose
 * @param {(callId: string) => void} props.onDecline
 * @param {(call: object) => void} props.onAccept
 * @param {(callIds: string[]) => void} props.onCancel
 */
export function CallDetailsContainer({ callId, now, onClose, onDecline, onAccept, onCancel }) {
  const call = useCallsState((state) => selectCallById(state, callId));
  const clashes = useCallsState((state) =>
    call ? selectClashingRequestCount(state, call, now) : 0,
  );
  const isBusy = useCallsState((state) => selectIsCallBusy(state, callId));
  if (!call) return null;

  const { name } = call.person;
  const isRequest = isOpenRequest(call, now);
  const isExpired = call.status === CALL_STATUS.PENDING && !isRequest;
  const footerButton = { size: BUTTON_SIZES.SM, disabled: isBusy };
  const formatPaymentNote = () => {
    if (isRequest) return COPY.DETAILS.HELD(name);
    return isExpired ? COPY.DETAILS.EXPIRED_REFUND(name) : COPY.DETAILS.BOOKED(name);
  };
  const renderActions = () => {
    if (isRequest) {
      return (
        <>
          <Button
            {...footerButton}
            variant={BUTTON_VARIANTS.DANGER_OUTLINE}
            onClick={() => onDecline(call.id)}
          >
            {COPY.REQUESTS.DECLINE}
          </Button>
          <Button {...footerButton} isLoading={isBusy} onClick={() => onAccept(call)}>
            {COPY.REQUESTS.ACCEPT}
          </Button>
        </>
      );
    }
    if (call.status !== CALL_STATUS.UPCOMING) return undefined;
    return (
      <Button
        {...footerButton}
        variant={BUTTON_VARIANTS.DANGER_OUTLINE}
        onClick={() => onCancel([call.id])}
      >
        {COPY.DETAILS.CANCEL}
      </Button>
    );
  };

  return (
    <CallDetailsPanel
      isOpen
      onClose={onClose}
      closeLabel={COPY.DETAILS.CLOSE}
      name={name}
      initials={personInitials(call)}
      memberLine={formatMemberLine(call)}
      chips={
        (isRequest || isExpired) && (
          <>
            <StatusChip>{formatBookingHistory(call)}</StatusChip>
            {isRequest ? (
              <StatusChip
                tone={STATUS_CHIP_TONES.CAUTION}
                icon={<ClockIcon className="size-2.5" />}
              >
                {formatRespondIn(call, now)}
              </StatusChip>
            ) : (
              <StatusChip>{COPY.DETAILS.EXPIRED}</StatusChip>
            )}
          </>
        )
      }
      details={
        <>
          <DetailRow
            icon={renderModeIcon(call.mode)}
            label={COPY.DETAILS.CALL}
            value={formatCallKind(call)}
          />
          <DetailRow
            icon={<CalendarIcon className="size-3.5" />}
            label={COPY.DETAILS.WHEN}
            value={formatCallWhen(call)}
            note={isRequest && clashes ? COPY.REQUESTS.CLASH(clashes) : undefined}
          />
          <DetailRow
            icon={<WalletIcon className="size-3.5" />}
            label={COPY.DETAILS.PAYMENT}
            value={COPY.DETAILS.PAID(formatPrice(call))}
            note={formatPaymentNote()}
          />
        </>
      }
      message={call.message ? { label: COPY.DETAILS.MESSAGE(name), text: call.message } : undefined}
      actions={renderActions()}
    />
  );
}
