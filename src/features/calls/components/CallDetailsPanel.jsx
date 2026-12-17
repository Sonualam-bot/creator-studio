import { useId } from 'react';
import { XIcon } from '@/components/icons';
import { Avatar, AVATAR_TONES, IconButton, SidePanel } from '@/components/ui';

/**
 * Side panel with everything about one call (C23).
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {string} props.closeLabel
 * @param {string} props.name
 * @param {string} props.initials
 * @param {string} props.memberLine  "@priya.wellness · Fan since Aug 2026"
 * @param {import('react').ReactNode} [props.chips]
 * @param {import('react').ReactNode} props.details  DetailRow items
 * @param {{ label: string, text: string }} [props.message]
 * @param {import('react').ReactNode} [props.actions]
 */
export function CallDetailsPanel({
  isOpen,
  onClose,
  closeLabel,
  name,
  initials,
  memberLine,
  chips,
  details,
  message,
  actions,
}) {
  const titleId = useId();
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} labelledBy={titleId} footer={actions}>
      <header className="flex items-start gap-3.5 border-b border-stroke pb-3.5">
        <Avatar initials={initials} tone={AVATAR_TONES.SUBTLE} className="size-13 text-lg" />
        <div className="min-w-0 flex-1 pt-0.5">
          <h2 id={titleId} className="text-xl font-semibold text-content-strong">
            {name}
          </h2>
          <p className="mt-1 text-caption text-content-muted">{memberLine}</p>
          {chips && <div className="mt-1.5 flex flex-wrap gap-2">{chips}</div>}
        </div>
        <IconButton label={closeLabel} icon={<XIcon />} onClick={onClose} className="-mt-1" />
      </header>
      <dl className="mt-5 flex flex-col gap-4">{details}</dl>
      {message && (
        <div className="mt-5 rounded-xl bg-surface-subtle p-4">
          <p className="text-xs font-medium text-content">{message.label}</p>
          <p className="mt-2 text-body leading-5.25 text-content-strong">“{message.text}”</p>
        </div>
      )}
    </SidePanel>
  );
}
