import { render, screen } from '@testing-library/react';
import { createSeedCalls } from '@/services/mock/fixtures/calls.fixture';
import { getRespondBy } from '@/utils/calls';
import { MS_PER_MINUTE } from '@/utils/constants';
import { CALLS_COPY as COPY } from '../copy';
import { CALLS_OPERATIONS, CallsProvider, callsReducer, initialCallsState } from '../state';
import { CallDetailsContainer } from './CallDetailsContainer';

const NOW = new Date(2026, 9, 5, 13, 45).getTime();
const CALLS = createSeedCalls({ now: NOW, nextCallInMinutes: 135 });
const LOADED = callsReducer(initialCallsState, {
  type: CALLS_OPERATIONS.load.SUCCESS,
  payload: { calls: CALLS, stats: {}, agentSummary: { brands: [] } },
});
const PRIYA = CALLS.find((call) => call.id === 'call-priya');

const renderPanel = (now) =>
  render(
    <CallsProvider initialStateOverride={LOADED}>
      <CallDetailsContainer
        callId={PRIYA.id}
        now={now}
        onClose={vi.fn()}
        onDecline={vi.fn()}
        onAccept={vi.fn()}
        onCancel={vi.fn()}
      />
    </CallsProvider>,
  );

describe('CallDetailsContainer', () => {
  it('lets the creator answer an open request (C23)', () => {
    renderPanel(NOW);

    expect(screen.getByRole('button', { name: COPY.REQUESTS.ACCEPT })).toBeEnabled();
    expect(screen.getByText(/Respond in/)).toBeInTheDocument();
  });

  it('makes a request read-only once it expires while the panel is open', () => {
    renderPanel(getRespondBy(PRIYA) + MS_PER_MINUTE);

    expect(screen.queryByRole('button', { name: COPY.REQUESTS.ACCEPT })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: COPY.REQUESTS.DECLINE })).not.toBeInTheDocument();
    expect(screen.queryByText(/Respond in/)).not.toBeInTheDocument();
    expect(screen.getByText(COPY.DETAILS.EXPIRED)).toBeInTheDocument();
  });
});
