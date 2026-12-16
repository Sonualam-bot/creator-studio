import { Divider } from '@/components/ui';
import { AuthCard, AuthCardSection } from './AuthCard';
import { AuthForm } from './AuthForm';
import { WelcomeHeader } from './WelcomeHeader';

/**
 * Frame 3a (email and phone variants): welcome header, one identifier field, optional social section.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {import('react').ReactNode} props.field         the identifier TextField
 * @param {import('react').ComponentProps<typeof AuthForm>} props.form  submit props
 * @param {import('react').ReactNode} [props.alternatives] e.g. social buttons, shown under a divider
 */
export function SignInView({ title, subtitle, field, form, alternatives }) {
  return (
    <AuthCard>
      <AuthCardSection className="flex flex-col gap-8 pb-8">
        <WelcomeHeader title={title} subtitle={subtitle} />
        <AuthForm {...form}>{field}</AuthForm>
      </AuthCardSection>
      {alternatives && (
        <>
          <Divider />
          <AuthCardSection className="pt-8">{alternatives}</AuthCardSection>
        </>
      )}
    </AuthCard>
  );
}
