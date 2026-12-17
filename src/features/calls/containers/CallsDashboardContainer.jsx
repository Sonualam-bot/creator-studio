import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertTriangleIcon, CalendarIcon } from '@/components/icons';
import { PageLoadState } from '@/components/layout';
import { Button, BUTTON_VARIANTS, Tabs, Toast } from '@/components/ui';
import { CALL_KINDS, CALLS_CONFIG, ROUTES, toCallLobbyPath } from '@/config';
import { useNow } from '@/hooks';
import { cn } from '@/utils/cn';
import { CallsMainColumn, CallsMainHeader, CallsPage, ChevronLink } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { AgentSummaryContainer } from './AgentSummaryContainer';
import { CallOverlaysContainer } from './CallOverlaysContainer';
import { CallStatsContainer } from './CallStatsContainer';
import { NextCallContainer } from './NextCallContainer';
import { RequestsContainer } from './RequestsContainer';
import { UpcomingCallsContainer } from './UpcomingCallsContainer';
import { useCallActionsWithToast } from './useCallActionsWithToast';
import { useCallOverlays } from './useCallOverlays';
import { useCallsLoader } from './useCallsLoader';

const TAB_ID_PREFIX = 'call-requests';
const TAB_ITEMS = Object.freeze([
  { id: CALL_KINDS.BRAND, label: COPY.TABS.BRANDS },
  { id: CALL_KINDS.FAN, label: COPY.TABS.FANS },
]);

/** Frames C1, C23, C32, C36, C48–C50: requests, upcoming calls and the next call. */
export function CallsDashboardContainer() {
  const navigate = useNavigate();
  const now = useNow(CALLS_CONFIG.CLOCK_TICK_MS);
  const { isLoaded, hasError, retry } = useCallsLoader();
  const [kind, setKind] = useState(CALL_KINDS.FAN);
  const overlays = useCallOverlays();
  const { toast, acceptRequest, confirmDeclined, confirmCancelled } = useCallActionsWithToast();

  if (!isLoaded) {
    return (
      <PageLoadState
        loadingLabel={COPY.LOADING}
        error={hasError ? COPY.LOAD_ERROR : undefined}
        retryLabel={COPY.RETRY}
        onRetry={retry}
      />
    );
  }

  const join = (callId) => navigate(toCallLobbyPath(callId));
  const accept = async (call) => {
    if (await acceptRequest(call)) overlays.closeDetails();
  };

  return (
    <CallsPage
      title={COPY.TITLE}
      subtitle={COPY.SUBTITLE}
      action={
        <Button
          variant={BUTTON_VARIANTS.PLAIN}
          leadingIcon={<CalendarIcon className="size-4" />}
          onClick={() => navigate(ROUTES.BOOKINGS.AVAILABILITY)}
          className="mt-2.25 h-10.25 gap-1.5 rounded-xl px-4.75 text-sm"
        >
          {COPY.MANAGE}
        </Button>
      }
      stats={<CallStatsContainer />}
      main={
        <CallsMainColumn
          header={
            <CallsMainHeader
              tabs={
                <Tabs
                  label={COPY.TABS_LABEL}
                  idPrefix={TAB_ID_PREFIX}
                  tabs={TAB_ITEMS}
                  activeId={kind}
                  onSelect={setKind}
                />
              }
              link={
                <ChevronLink
                  href={ROUTES.BOOKINGS.PAST_CALLS}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(ROUTES.BOOKINGS.PAST_CALLS);
                  }}
                >
                  {COPY.PAST_CALLS}
                </ChevronLink>
              }
            />
          }
          requests={
            <div
              role="tabpanel"
              id={`${TAB_ID_PREFIX}-panel-${kind}`}
              aria-labelledby={`${TAB_ID_PREFIX}-tab-${kind}`}
            >
              <RequestsContainer
                kind={kind}
                now={now}
                selectedCallId={overlays.detailsCallId}
                onViewDetails={overlays.openDetails}
                onDecline={overlays.openDecline}
                onAccept={accept}
              />
            </div>
          }
          upcoming={
            <UpcomingCallsContainer
              now={now}
              onDetails={overlays.openDetails}
              onCancel={overlays.openCancel}
              onJoin={join}
            />
          }
        />
      }
      aside={
        <>
          <NextCallContainer now={now} onJoin={join} />
          <AgentSummaryContainer />
        </>
      }
    >
      <CallOverlaysContainer
        overlays={overlays}
        now={now}
        onAccept={accept}
        onDeclined={confirmDeclined}
        onCancelled={confirmCancelled}
      />
      <Toast
        message={toast.message}
        action={toast.action}
        icon={toast.isError ? <AlertTriangleIcon /> : undefined}
        className={cn('h-10.25', toast.isError ? 'bg-danger' : 'bg-positive')}
      />
    </CallsPage>
  );
}
