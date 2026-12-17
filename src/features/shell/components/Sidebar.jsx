/**
 * App sidebar: brand, website card, navigation, and the account card pinned to the bottom.
 * @param {object} props
 * @param {string} props.brand
 * @param {import('react').ReactNode} props.websiteCard
 * @param {import('react').ReactNode} props.nav
 * @param {import('react').ReactNode} props.account
 */
export function Sidebar({ brand, websiteCard, nav, account }) {
  return (
    <div className="flex h-full flex-col px-5.25 pt-6.5 pb-6.5">
      <p className="flex items-center gap-2 text-base font-semibold text-content-strong">
        <span aria-hidden="true" className="size-6 rounded-md bg-primary" />
        {brand}
      </p>
      {websiteCard}
      <div className="min-h-0 flex-1 overflow-y-auto">{nav}</div>
      <div className="pt-4">{account}</div>
    </div>
  );
}
