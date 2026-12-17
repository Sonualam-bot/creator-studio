import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ChevronsUpDownIcon } from '@/components/icons';
import { useDismiss } from '@/hooks';
import { Avatar } from '@/components/ui';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * Signed-in creator at the foot of the sidebar. The card is a disclosure button that reveals the
 * account actions (sign-out); a plain list of buttons, so Tab moves through them as usual.
 * @param {object} props
 * @param {string} props.name
 * @param {string} props.detail  email or phone
 * @param {string} props.initials
 * @param {string|null} [props.avatarUrl]
 * @param {string} props.menuLabel  accessible name of the actions list
 * @param {string} props.signOutLabel
 * @param {() => void} props.onSignOut
 */
export function UserCard({
  name,
  detail,
  initials,
  avatarUrl,
  menuLabel,
  signOutLabel,
  onSignOut,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const itemRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(rootRef, isOpen, close, triggerRef);

  useEffect(() => {
    if (isOpen) itemRef.current?.focus();
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative">
      {isOpen && (
        <ul
          id={menuId}
          aria-label={menuLabel}
          className="absolute inset-x-0 bottom-full z-(--z-dropdown) mb-2 rounded-xl border border-stroke bg-surface p-1 shadow-card"
        >
          <li>
            <button
              ref={itemRef}
              type="button"
              onClick={onSignOut}
              className="flex h-9 w-full items-center rounded-lg px-3 text-sm text-content hover:bg-surface-sunken focus-visible:bg-surface-sunken focus-visible:outline-none"
            >
              {signOutLabel}
            </button>
          </li>
        </ul>
      )}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          FOCUS_RING_CLASSES,
          'flex h-15.5 w-full items-center gap-2.5 rounded-xl border border-stroke bg-surface px-3 text-left hover:bg-surface-muted',
        )}
      >
        <Avatar initials={initials} src={avatarUrl} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm text-content-strong">{name}</span>
          <span className="block truncate text-2xs text-content-subtle">{detail}</span>
        </span>
        <ChevronsUpDownIcon className="text-content-subtle" />
      </button>
    </div>
  );
}
