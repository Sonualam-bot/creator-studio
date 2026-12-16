import { ArrowLeftIcon } from '@/components/icons';
import { IconButton } from '@/components/ui';
import { AuthCard, AuthCardSection } from './AuthCard';

/**
 * Shared frame for every step after 3a: back button, optional identifier chip, header, body.
 * @param {object} props
 * @param {string} props.backLabel
 * @param {() => void} props.onBack
 * @param {import('react').ReactNode} [props.identifier]  usually an <IdentifierChip />
 * @param {import('react').ReactNode} props.header        usually a <StepHeader />
 * @param {import('react').ReactNode} props.children
 */
export function AuthStepLayout({ backLabel, onBack, identifier, header, children }) {
  return (
    <AuthCard>
      <AuthCardSection className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <IconButton
            label={backLabel}
            icon={<ArrowLeftIcon />}
            onClick={onBack}
            className="-ml-2"
          />
          {identifier}
        </div>
        {header}
        {children}
      </AuthCardSection>
    </AuthCard>
  );
}
