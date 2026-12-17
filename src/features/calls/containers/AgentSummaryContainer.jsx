import { useNavigate } from 'react-router';
import { ROUTES } from '@/config';
import { AgentSummaryCard } from '../components';
import { CALLS_COPY as COPY } from '../copy';
import { selectAgentSummary, useCallsState } from '../state';

/** What the AI agent did for the creator, linking to Brands & Work (C1). */
export function AgentSummaryContainer() {
  const navigate = useNavigate();
  const summary = useCallsState(selectAgentSummary);
  if (!summary?.brands.length) return null;
  return (
    <AgentSummaryCard
      summary={COPY.AGENT.SUMMARY(summary.brands)}
      actionLabel={COPY.AGENT.VIEW_ALL}
      onAction={() => navigate(ROUTES.APP.BRANDS)}
    />
  );
}
