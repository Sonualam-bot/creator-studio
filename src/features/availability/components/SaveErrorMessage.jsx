/**
 * Save failure shown under the header actions (C40), referenced by the Save button.
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.children
 */
export function SaveErrorMessage({ id, children }) {
  return (
    <p id={id} role="alert" className="basis-full text-right text-xs text-danger">
      {children}
    </p>
  );
}
