/**
 * Main column of the calls dashboard: tab row, requests, then upcoming calls (C1).
 * @param {object} props
 * @param {import('react').ReactNode} props.header
 * @param {import('react').ReactNode} props.requests
 * @param {import('react').ReactNode} props.upcoming
 */
export function CallsMainColumn({ header, requests, upcoming }) {
  return (
    <>
      {header}
      <div className="mt-4.75">{requests}</div>
      <div className="mt-6.25">{upcoming}</div>
    </>
  );
}
