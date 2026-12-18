import { useNavigate } from 'react-router';
import { CalendarIcon, DollarCircleIcon, GlobeIcon } from '@/components/icons';
import { PageLoadState } from '@/components/layout';
import { Select, TabPanel, Tabs, Toast } from '@/components/ui';
import { BOOKINGS_CONFIG, ROUTES } from '@/config';
import { selectSessionUser, useAuthState } from '@/features/auth';
import { BookingLinkPillContainer } from '@/features/shell';
import {
  AvailabilityPage,
  PricingPanel,
  SaveAvailabilityButton,
  SaveErrorMessage,
  UnsavedChangesDialog,
} from '../components';
import { AVAILABILITY_COPY as COPY } from '../copy';
import {
  selectChangedSection,
  selectDraft,
  selectIsSaving,
  selectLoadErrorCode,
  selectSaveErrorCode,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';
import { AvailabilitySettingsContainer } from './AvailabilitySettingsContainer';
import { useAvailabilityLoader } from './useAvailabilityLoader';
import { useLeaveGuard } from './useLeaveGuard';
import { useSaveWithToast } from './useSaveWithToast';
import { useTabGuard } from './useTabGuard';

const TABS = Object.freeze({ AVAILABILITY: 'availability', PRICING: 'pricing' });
const TAB_ITEMS = Object.freeze([
  { id: TABS.AVAILABILITY, label: COPY.TABS.AVAILABILITY, icon: <CalendarIcon /> },
  { id: TABS.PRICING, label: COPY.TABS.PRICING, icon: <DollarCircleIcon /> },
]);
const TAB_ID_PREFIX = 'bookings-settings';
const SAVE_ERROR_ID = 'availability-save-error';

/** Frames C5, C25–C27, C40–C42: availability settings with save and leave guards. */
export function AvailabilityContainer() {
  const navigate = useNavigate();
  const userId = useAuthState(selectSessionUser)?.id;
  const isLoaded = useAvailabilityLoader();
  const draft = useAvailabilityState(selectDraft);
  const changedSection = useAvailabilityState(selectChangedSection);
  const isSaving = useAvailabilityState(selectIsSaving);
  const saveErrorCode = useAvailabilityState(selectSaveErrorCode);
  const loadErrorCode = useAvailabilityState(selectLoadErrorCode);
  const { setTimezone, load } = useAvailabilityActions();

  const isDirty = changedSection !== null;
  const { saveChanges, isToastVisible } = useSaveWithToast();
  const leave = useLeaveGuard({ isDirty, saveChanges });
  const tabs = useTabGuard({
    initialTab: TABS.AVAILABILITY,
    guardedTab: TABS.AVAILABILITY,
    isDirty,
    saveChanges,
  });

  if (!isLoaded) {
    return (
      <PageLoadState
        loadingLabel={COPY.LOADING}
        error={loadErrorCode ? COPY.LOAD_ERROR : undefined}
        retryLabel={COPY.RETRY}
        onRetry={() => load({ userId })}
      />
    );
  }

  const section = changedSection ? COPY.SECTIONS[changedSection] : null;
  const saveError = saveErrorCode ? COPY.SAVE_ERROR : undefined;
  const isDialogOpen = leave.isOpen || tabs.dialog.isOpen;
  // C41 (leaving the page) and C42 (switching tab) ask the same question with different copy.
  const guards = [
    { id: 'leave', guard: leave, copy: COPY.LEAVE },
    { id: 'switch-tab', guard: tabs.dialog, copy: COPY.SWITCH_TAB },
  ];

  return (
    <AvailabilityPage
      backLabel={COPY.BACK}
      backAriaLabel={COPY.BACK_LABEL}
      backHref={ROUTES.BOOKINGS.ROOT}
      onBack={(event) => {
        event.preventDefault();
        navigate(ROUTES.BOOKINGS.ROOT);
      }}
      title={COPY.TITLE}
      subtitle={COPY.SUBTITLE}
      actions={
        <>
          <Select
            label={COPY.TIMEZONE}
            value={draft.timezone}
            options={BOOKINGS_CONFIG.TIMEZONES}
            onChange={setTimezone}
            leadingIcon={<GlobeIcon className="size-3.5" />}
          />
          <SaveAvailabilityButton
            label={COPY.SAVE}
            savingLabel={COPY.SAVING}
            isDirty={isDirty}
            isSaving={isSaving}
            onSave={saveChanges}
            describedBy={saveError ? SAVE_ERROR_ID : undefined}
          />
          {saveError && !isDialogOpen && (
            <SaveErrorMessage id={SAVE_ERROR_ID}>{saveError}</SaveErrorMessage>
          )}
        </>
      }
      tabs={
        <Tabs
          label={COPY.TABS_LABEL}
          idPrefix={TAB_ID_PREFIX}
          tabs={TAB_ITEMS}
          activeId={tabs.activeTab}
          onSelect={tabs.selectTab}
        />
      }
      floating={isToastVisible ? null : <BookingLinkPillContainer />}
    >
      <TabPanel idPrefix={TAB_ID_PREFIX} activeId={tabs.activeTab}>
        {tabs.activeTab === TABS.AVAILABILITY ? (
          <AvailabilitySettingsContainer />
        ) : (
          <PricingPanel title={COPY.PRICING.TITLE} body={COPY.PRICING.BODY} />
        )}
      </TabPanel>

      <Toast message={isToastVisible ? COPY.SAVED_TOAST : ''} />
      {guards.map(({ id, guard, copy }) => (
        <UnsavedChangesDialog
          key={id}
          {...guard}
          isSaving={isSaving}
          error={saveError}
          isOpen={guard.isOpen && section !== null}
          copy={copy}
          body={section ? copy.BODY(section) : ''}
        />
      ))}
    </AvailabilityPage>
  );
}
