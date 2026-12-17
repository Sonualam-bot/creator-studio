import {
  FIELD_MESSAGE_TONES,
  FieldMessage,
  Form,
  TEXT_FIELD_SIZES,
  TextField,
} from '@/components/ui';
import { UsernameSuggestions } from './UsernameSuggestions';

/**
 * The profile fields: avatar slot, first and last name, username with suggestions and the
 * public URL preview (frame 3f). Field props are spread onto TextField.
 * @param {object} props
 * @param {import('react').ReactNode} props.avatar
 * @param {object} props.firstName       TextField props
 * @param {object} props.lastName        TextField props
 * @param {object} props.username        TextField props
 * @param {{ label: string, items: string[], onSelect: (value: string) => void }} props.suggestions
 * @param {string} props.publicUrl
 * @param {string|null} [props.formError]
 * @param {{ onSubmit: () => void, submitLabel: string, canSubmit: boolean, isSubmitting: boolean }} props.form
 */
export function ProfileForm({
  avatar,
  firstName,
  lastName,
  username,
  suggestions,
  publicUrl,
  formError,
  form,
}) {
  return (
    <Form {...form}>
      {avatar}
      <div className="grid grid-cols-2 gap-3">
        <TextField size={TEXT_FIELD_SIZES.SM} autoComplete="given-name" {...firstName} />
        <TextField size={TEXT_FIELD_SIZES.SM} autoComplete="family-name" {...lastName} />
      </div>
      <TextField
        size={TEXT_FIELD_SIZES.SM}
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        {...username}
      >
        <UsernameSuggestions
          label={suggestions.label}
          suggestions={suggestions.items}
          onSelect={suggestions.onSelect}
          className="-mt-0.5"
        />
      </TextField>
      <p className="text-center text-xs leading-3.5 text-content-subtle">{publicUrl}</p>
      <FieldMessage tone={FIELD_MESSAGE_TONES.ERROR} className="justify-center">
        {formError}
      </FieldMessage>
    </Form>
  );
}
