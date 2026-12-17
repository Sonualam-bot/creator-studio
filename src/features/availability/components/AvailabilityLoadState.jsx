import { Button } from '@/components/ui';

/**
 * Shown until availability has loaded: a status line, or the error with a retry.
 * @param {object} props
 * @param {string} props.loadingLabel
 * @param {string} [props.error]
 * @param {string} props.retryLabel
 * @param {() => void} props.onRetry
 */
export function AvailabilityLoadState({ loadingLabel, error, retryLabel, onRetry }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 p-8 text-sm text-content-muted">
      {error ? (
        <>
          <p role="alert">{error}</p>
          <Button onClick={onRetry}>{retryLabel}</Button>
        </>
      ) : (
        <p role="status">{loadingLabel}</p>
      )}
    </main>
  );
}
