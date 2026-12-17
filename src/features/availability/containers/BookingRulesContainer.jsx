import { BOOKINGS_CONFIG } from '@/config';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { RuleRow, SettingsCard } from '../components';
import { AVAILABILITY_COPY } from '../copy';
import { selectDraft, useAvailabilityActions, useAvailabilityState } from '../state';

const COPY = AVAILABILITY_COPY.RULES;
const { RULES } = BOOKINGS_CONFIG;

const RULE_ROWS = Object.freeze([
  { rule: 'breakMinutes', label: COPY.BREAK, options: RULES.BREAK_MINUTES },
  { rule: 'noticeHours', label: COPY.NOTICE, options: RULES.NOTICE_HOURS },
  { rule: 'bookAheadDays', label: COPY.AHEAD, options: RULES.BOOK_AHEAD_DAYS },
]);

/** Booking rules card (C5). */
export function BookingRulesContainer() {
  const { rules } = useAvailabilityState(selectDraft);
  const { setRule, resetRules } = useAvailabilityActions();

  return (
    <SettingsCard title={COPY.TITLE} description={COPY.BODY}>
      <ul className="mt-1.75">
        {RULE_ROWS.map(({ rule, label, options }) => (
          <RuleRow
            key={rule}
            label={label}
            value={rules[rule]}
            options={options}
            onChange={(value) => setRule({ rule, value })}
          />
        ))}
      </ul>
      <Button
        variant={BUTTON_VARIANTS.LINK}
        size={BUTTON_SIZES.INLINE}
        onClick={resetRules}
        className="mt-2 text-xs leading-4"
      >
        {COPY.RESET}
      </Button>
    </SettingsCard>
  );
}
