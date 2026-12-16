/**
 * Centered brand mark, title and subtitle (frame 3a).
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {string} [props.logoSrc]  brand logo; a neutral placeholder circle is shown when absent
 */
export function WelcomeHeader({ title, subtitle, logoSrc }) {
  return (
    <header className="flex flex-col items-center gap-1 text-center">
      {logoSrc ? (
        <img src={logoSrc} alt="" className="mb-5 size-18 rounded-full" />
      ) : (
        <span aria-hidden className="mb-5 size-18 rounded-full bg-surface-sunken" />
      )}
      <h1 className="text-xl font-semibold text-content">{title}</h1>
      <p className="text-body text-content-muted">{subtitle}</p>
    </header>
  );
}
