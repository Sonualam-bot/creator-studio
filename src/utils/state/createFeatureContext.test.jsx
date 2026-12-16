import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createFeatureContext } from './createFeatureContext';

const INCREMENT = 'counter/increment';
const reducer = (state, action) =>
  action.type === INCREMENT ? { ...state, count: state.count + 1 } : state;

const { Provider, useFeatureState, useFeatureActions } = createFeatureContext({
  name: 'Counter',
  reducer,
  initialState: { count: 0 },
  createActions: ({ dispatch, getState }) => ({
    increment: () => dispatch({ type: INCREMENT }),
    readCount: () => getState().count,
  }),
});

function Count() {
  const count = useFeatureState((state) => state.count);
  return <output>{count}</output>;
}

function IncrementButton({ onRender }) {
  const { increment } = useFeatureActions();
  onRender();
  return <button onClick={increment}>add</button>;
}

describe('createFeatureContext', () => {
  it('exposes state through selectors and updates on actions', async () => {
    render(
      <Provider>
        <Count />
        <IncrementButton onRender={() => {}} />
      </Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'add' }));
    expect(screen.getByRole('status')).toHaveTextContent('1');
  });

  it('does not re-render action-only consumers when state changes', async () => {
    const onRender = vi.fn();
    render(
      <Provider>
        <Count />
        <IncrementButton onRender={onRender} />
      </Provider>,
    );
    const rendersBefore = onRender.mock.calls.length;
    await userEvent.click(screen.getByRole('button', { name: 'add' }));
    expect(onRender.mock.calls.length).toBe(rendersBefore);
  });

  it('supports an initial state override for tests and stories', () => {
    render(
      <Provider initialStateOverride={{ count: 5 }}>
        <Count />
      </Provider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('5');
  });

  it('throws a helpful error outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Count />)).toThrow(
      'useCounterState must be used inside <CounterProvider>.',
    );
  });
});
