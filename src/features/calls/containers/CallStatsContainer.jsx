import { BroadcastIcon } from '@/components/icons';
import { formatCount } from '@/utils/formatters';
import { StatCard, StatsRow } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { selectStats, useCallsState } from '../state';

const STAT_IDS = Object.freeze(Object.keys(COPY.STATS.ITEMS));

/** Totals with their weekly change (C1). */
export function CallStatsContainer() {
  const stats = useCallsState(selectStats);
  return (
    <StatsRow label={COPY.STATS.LABEL}>
      {STAT_IDS.filter((id) => stats[id]).map((id) => (
        <StatCard
          key={id}
          icon={<BroadcastIcon className="size-3.5" />}
          label={COPY.STATS.ITEMS[id]}
          value={formatCount(stats[id].total)}
          delta={COPY.STATS.DELTA(stats[id].weekDelta)}
          deltaSuffix={COPY.STATS.DELTA_SUFFIX}
        />
      ))}
    </StatsRow>
  );
}
