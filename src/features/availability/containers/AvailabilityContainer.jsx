import { useNavigate } from 'react-router';
import { CalendarIcon, DollarCircleIcon, GlobeIcon } from '@/components/icons';
import { PageLoadState } from '@/components/layout';
import { Select, Tabs, Toast } from '@/components/ui';
import { BOOKINGS_CONFIG, ROUTES } from '@/config';
import { selectSessionUser, useAuthState } from '@/features/auth';
import { BookingLinkPillContainer } from '@/features/shell';
import {
  AvailabilityColumns,
  AvailabilityPage,
  BarterStatus,
  PricingPanel,
  SaveAvailabilityButton,
  SettingsCard,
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
import { BookingRulesContainer } from './BookingRulesContainer';
import { UnavailableDaysContainer } from './UnavailableDaysContainer';
import { useAvailabilityLoader } from './useAvailabilityLoader';
import { useLeaveGuard } from './useLeaveGuard';
import { useSaveWithToast } from './useSaveWithToast';
import { useTabGuard } from './useTabGuard';
import { WeeklyHoursContainer } from './WeeklyHoursContainer';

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
  const dialogProps = { isSaving, error: saveError };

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
            <p
              id={SAVE_ERROR_ID}
              role="alert"
              className="basis-full text-right text-xs text-danger"
            >
              {saveError}
            </p>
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
      <div
        role="tabpanel"
        id={`${TAB_ID_PREFIX}-panel-${tabs.activeTab}`}
        aria-labelledby={`${TAB_ID_PREFIX}-tab-${tabs.activeTab}`}
        tabIndex={0}
        className="focus-visible:outline-none"
      >
        {tabs.activeTab === TABS.AVAILABILITY ? (
          <AvailabilityColumns
            main={<WeeklyHoursContainer />}
            aside={
              <>
                <UnavailableDaysContainer />
                <BookingRulesContainer />
                <SettingsCard title={COPY.BARTER.TITLE} description={COPY.BARTER.BODY}>
                  <BarterStatus status={COPY.BARTER.STATUS} footnote={COPY.BARTER.FOOTNOTE} />
                </SettingsCard>
              </>
            }
          />
        ) : (
          <PricingPanel title={COPY.PRICING.TITLE} body={COPY.PRICING.BODY} />
        )}
      </div>

      <Toast message={isToastVisible ? COPY.SAVED_TOAST : ''} />
      <UnsavedChangesDialog
        {...dialogProps}
        {...leave}
        isOpen={leave.isOpen && section !== null}
        copy={COPY.LEAVE}
        body={section ? COPY.LEAVE.BODY(section) : ''}
      />
      <UnsavedChangesDialog
        {...dialogProps}
        {...tabs.dialog}
        isOpen={tabs.dialog.isOpen && section !== null}
        copy={COPY.SWITCH_TAB}
        body={section ? COPY.SWITCH_TAB.BODY(section) : ''}
      />
    </AvailabilityPage>
  );
}
