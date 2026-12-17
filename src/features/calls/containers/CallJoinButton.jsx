import { VideoIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { CALL_PHASES } from '../state';

const VARIANTS = Object.freeze({
  [CALL_PHASES.JOIN_OPEN]: BUTTON_VARIANTS.PRIMARY,
  [CALL_PHASES.LIVE]: BUTTON_VARIANTS.DANGER,
});

/**
 * Join button for a call whose join window is open, or that is live (C48, C50).
 * @param {object} props
 * @param {string} props.phase
 * @param {string} props.label
 * @param {() => void} props.onJoin
 * @param {string} [props.variant]  overrides the phase's look, e.g. on the dark card
 * @param {boolean} [props.fullWidth]
 * @param {boolean} [props.showIcon]
 */
export function CallJoinButton({
  phase,
  label,
  onJoin,
  variant,
  fullWidth = false,
  showIcon = true,
}) {
  return (
    <Button
      variant={variant ?? VARIANTS[phase]}
      size={BUTTON_SIZES.XS}
      fullWidth={fullWidth}
      leadingIcon={showIcon ? <VideoIcon className="size-3.5" /> : undefined}
      onClick={onJoin}
    >
      {label}
    </Button>
  );
}
