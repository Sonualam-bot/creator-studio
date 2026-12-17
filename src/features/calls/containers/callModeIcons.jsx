import { PhoneIcon, VideoIcon } from '@/components/icons';
import { CALL_MODES } from '@/config';

const MODE_ICONS = Object.freeze({ [CALL_MODES.VIDEO]: VideoIcon, [CALL_MODES.VOICE]: PhoneIcon });

/** Icon for a call's mode (video or voice). */
export function renderModeIcon(mode, className = 'size-3.5') {
  const Icon = MODE_ICONS[mode];
  return <Icon className={className} />;
}
