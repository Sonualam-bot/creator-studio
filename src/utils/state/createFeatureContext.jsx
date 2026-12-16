import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react';

/**
 * Builds the Context + useReducer plumbing for one feature, so every feature follows the same
 * pattern without repeating boilerplate.
 *
 * State and actions live in separate contexts: components that only dispatch (e.g. a submit
 * container) don't re-render when state changes, because the actions object is stable.
 *
 * @template S
 * @param {object} options
 * @param {string} options.name                     feature name, used in devtools and error messages
 * @param {(state: S, action: {type: string, payload?: unknown}) => S} options.reducer  pure reducer
 * @param {S} options.initialState
 * @param {(initialState: S) => S} [options.init]  lazy initialiser, e.g. to restore a persisted session
 * @param {(api: { dispatch: Function, getState: () => S }) => Record<string, Function>} options.createActions
 *        builds the feature's action functions (sync + async) once per Provider
 */
export function createFeatureContext({ name, reducer, initialState, init, createActions }) {
  const StateContext = createContext(null);
  const ActionsContext = createContext(null);
  StateContext.displayName = `${name}StateContext`;
  ActionsContext.displayName = `${name}ActionsContext`;

  function Provider({ children, initialStateOverride }) {
    const [state, dispatch] = useReducer(
      reducer,
      initialStateOverride ?? initialState,
      initialStateOverride || !init ? undefined : init,
    );
    const stateRef = useRef(state);

    useLayoutEffect(() => {
      stateRef.current = state;
    }, [state]);

    const getState = useCallback(() => stateRef.current, []);
    const actions = useMemo(() => createActions({ dispatch, getState }), [getState]);

    return (
      <ActionsContext.Provider value={actions}>
        <StateContext.Provider value={state}>{children}</StateContext.Provider>
      </ActionsContext.Provider>
    );
  }
  Provider.displayName = `${name}Provider`;

  const assertInsideProvider = (value, hookName) => {
    if (value === null) {
      throw new Error(`${hookName} must be used inside <${name}Provider>.`);
    }
    return value;
  };

  /**
   * @param {(state: S) => any} [selector] optional selector from the feature's selectors file
   */
  function useFeatureState(selector) {
    const state = assertInsideProvider(useContext(StateContext), `use${name}State`);
    return selector ? selector(state) : state;
  }

  function useFeatureActions() {
    return assertInsideProvider(useContext(ActionsContext), `use${name}Actions`);
  }

  return { Provider, useFeatureState, useFeatureActions };
}
