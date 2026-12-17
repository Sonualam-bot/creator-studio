/**
 * Row above the requests: request-source tabs on the left, a link on the right (C23, C36).
 * @param {object} props
 * @param {import('react').ReactNode} props.tabs
 * @param {import('react').ReactNode} props.link
 */
export function CallsMainHeader({ tabs, link }) {
  return (
    <div className="flex items-center justify-between gap-4">
      {tabs}
      {link}
    </div>
  );
}
