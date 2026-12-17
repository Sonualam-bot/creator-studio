import { FieldMessage, FIELD_MESSAGE_TONES } from '@/components/ui';
import { SAVE_ERROR_ID } from '../constants';

/**
 * Layout of frame 3g: heading, the preview beside the customizer, then the page actions.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {import('react').ReactNode} props.preview
 * @param {import('react').ReactNode} props.customizer
 * @param {import('react').ReactNode} props.benefits
 * @param {import('react').ReactNode} props.actions
 * @param {string|null} [props.error]
 */
export function WebsiteSetupPage({
  title,
  description,
  preview,
  customizer,
  benefits,
  actions,
  error,
}) {
  return (
    <main className="mx-auto max-w-360 px-12 pt-10 pb-40">
      <header className="text-center">
        <h1 className="text-3xl leading-8.75 font-bold text-content">{title}</h1>
        <p className="text-body tracking-copy text-content-muted">{description}</p>
      </header>
      <div className="mt-10.25 flex flex-col gap-5.75 lg:flex-row">
        <div className="min-w-0 flex-1 lg:max-w-200">{preview}</div>
        <div className="flex flex-col gap-3.25 lg:w-128 lg:shrink-0 lg:pt-1">
          {customizer}
          {benefits}
        </div>
      </div>
      <div className="mt-10.5 flex flex-wrap gap-4.25">{actions}</div>
      <FieldMessage id={SAVE_ERROR_ID} tone={FIELD_MESSAGE_TONES.ERROR} className="mt-4">
        {error}
      </FieldMessage>
    </main>
  );
}
