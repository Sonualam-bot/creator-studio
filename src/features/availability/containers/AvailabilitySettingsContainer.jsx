import { AvailabilityColumns, BarterStatus, SettingsCard } from '../components';
import { AVAILABILITY_COPY as COPY } from '../copy';
import { BookingRulesContainer } from './BookingRulesContainer';
import { UnavailableDaysContainer } from './UnavailableDaysContainer';
import { WeeklyHoursContainer } from './WeeklyHoursContainer';

/** The Availability tab (C5): weekly hours, with unavailable days, rules and barter beside them. */
export function AvailabilitySettingsContainer() {
  return (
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
  );
}
