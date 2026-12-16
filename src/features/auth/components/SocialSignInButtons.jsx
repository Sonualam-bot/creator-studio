import googleLogo from '@/assets/brands/google.svg';
import { AppleIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { SOCIAL_PROVIDERS } from '@/config';

const PROVIDER_ICONS = Object.freeze({
  [SOCIAL_PROVIDERS.GOOGLE]: <img src={googleLogo} alt="" className="size-5" />,
  [SOCIAL_PROVIDERS.APPLE]: <AppleIcon className="size-5" />,
});

/**
 * One secondary button per enabled provider (frame 3a, bottom section).
 * @param {object} props
 * @param {string[]} props.providers       ids from SOCIAL_PROVIDERS
 * @param {Record<string, string>} props.labels
 * @param {string|null} [props.loadingProvider]
 * @param {(provider: string) => void} props.onSelect
 */
export function SocialSignInButtons({ providers, labels, loadingProvider = null, onSelect }) {
  return (
    <div className="flex flex-col gap-3">
      {providers.map((provider) => (
        <Button
          key={provider}
          variant={BUTTON_VARIANTS.SECONDARY}
          size={BUTTON_SIZES.SM}
          fullWidth
          leadingIcon={PROVIDER_ICONS[provider]}
          isLoading={loadingProvider === provider}
          disabled={Boolean(loadingProvider)}
          onClick={() => onSelect(provider)}
        >
          {labels[provider]}
        </Button>
      ))}
    </div>
  );
}
