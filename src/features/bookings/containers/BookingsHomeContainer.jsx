import { useNavigate } from 'react-router';
import { PageLoadState } from '@/components/layout';
import { Button, BUTTON_SIZES } from '@/components/ui';
import { CalendarIcon } from '@/components/icons';
import { ROUTES } from '@/config';
import {
  selectIsConfigured,
  selectLoadErrorCode,
  useAvailabilityActions,
  useAvailabilityLoader,
  useAvailabilityState,
} from '@/features/availability';
import { selectSessionUser, useAuthState } from '@/features/auth';
import { CallsDashboardContainer } from '@/features/calls';
import { BookingsHero, BookingsHomePage, GetStartedCard, SetupStep } from '../components';
import { BOOKINGS_HOME_COPY as COPY, HERO_SAMPLE } from '../copy';

/** Step numbers as shown; the AI agent step is optional. */
const STEP_NUMBERS = Object.freeze({ HOURS: 1, AI_AGENT: 2 });
const REQUIRED_STEPS = Object.keys(STEP_NUMBERS).length;

/**
 * Bookings home: the get-started checklist (C0) until the creator has saved their hours, then
 * the calls dashboard (C1).
 */
export function BookingsHomeContainer() {
  const navigate = useNavigate();
  const userId = useAuthState(selectSessionUser)?.id;
  const isLoaded = useAvailabilityLoader();
  const loadErrorCode = useAvailabilityState(selectLoadErrorCode);
  const { load } = useAvailabilityActions();
  const hoursDone = useAvailabilityState(selectIsConfigured);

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
  if (hoursDone) return <CallsDashboardContainer />;

  const done = Number(hoursDone);
  const goToAvailability = () => navigate(ROUTES.BOOKINGS.AVAILABILITY);

  return (
    <BookingsHomePage
      title={COPY.TITLE}
      subtitle={COPY.SUBTITLE}
      hero={<BookingsHero copy={COPY.HERO} sample={HERO_SAMPLE} onStart={goToAvailability} />}
      checklist={
        <GetStartedCard
          heading={COPY.CHECKLIST.HEADING}
          done={done}
          total={REQUIRED_STEPS}
          progressLabel={COPY.CHECKLIST.PROGRESS(done, REQUIRED_STEPS)}
        >
          <SetupStep
            number={STEP_NUMBERS.HOURS}
            title={COPY.STEPS.HOURS.TITLE}
            body={COPY.STEPS.HOURS.BODY}
            isDone={hoursDone}
            doneLabel={COPY.CHECKLIST.DONE}
            action={
              <Button
                size={BUTTON_SIZES.XS}
                leadingIcon={<CalendarIcon className="size-3.5" />}
                onClick={goToAvailability}
              >
                {hoursDone ? COPY.STEPS.HOURS.CTA_DONE : COPY.STEPS.HOURS.CTA}
              </Button>
            }
          />
          <SetupStep
            number={STEP_NUMBERS.AI_AGENT}
            title={COPY.STEPS.AI_AGENT.TITLE}
            body={COPY.STEPS.AI_AGENT.BODY}
            badge={COPY.CHECKLIST.OPTIONAL}
          />
        </GetStartedCard>
      }
    />
  );
}
