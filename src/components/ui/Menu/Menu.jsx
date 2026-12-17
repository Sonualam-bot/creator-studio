import { useCallback, useId, useRef, useState } from 'react';
import { useDismiss } from '@/hooks';
import { cn } from '@/utils/cn';
import { KEYS } from '@/utils/constants';
import { FOCUS_RING_CLASSES } from '../focusRing';
import { IconButton } from '../IconButton';
import { MENU_ITEM_TONE_CLASSES, MENU_ITEM_TONES } from './Menu.styles';

const FIRST = 0;

/**
 * Icon button that opens a menu of actions (WAI-ARIA menu button). Arrow keys, Home and End move
 * between items; Escape closes and returns focus to the button; Tab closes.
 * @param {object} props
 * @param {string} props.label  accessible name of the button and menu
 * @param {import('react').ReactNode} props.icon
 * @param {Array<{ id: string, label: string, tone?: 'default'|'danger' }>} props.items
 * @param {(id: string) => void} props.onSelect
 * @param {string} [props.className]
 */
export function Menu({ label, icon, items, onSelect, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(rootRef, isOpen, close, triggerRef);

  const menuItems = () => [...(rootRef.current?.querySelectorAll('[role="menuitem"]') ?? [])];
  const focusItem = (index) => {
    const all = menuItems();
    all[(index + all.length) % all.length]?.focus();
  };
  const openAt = (index) => {
    setIsOpen(true);
    requestAnimationFrame(() => focusItem(index));
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === KEYS.ARROW_DOWN || event.key === KEYS.ARROW_UP) {
      event.preventDefault();
      openAt(event.key === KEYS.ARROW_DOWN ? FIRST : -1);
    }
  };

  const handleMenuKeyDown = (event) => {
    const all = menuItems();
    const index = all.indexOf(document.activeElement);
    const moves = {
      [KEYS.ARROW_DOWN]: index + 1,
      [KEYS.ARROW_UP]: index - 1,
      [KEYS.HOME]: FIRST,
      [KEYS.END]: -1,
    };
    if (event.key in moves) {
      event.preventDefault();
      focusItem(moves[event.key]);
    } else if (event.key === KEYS.TAB) {
      // Leave focus on the button, so Tab moves on from there instead of from <body>.
      triggerRef.current?.focus();
      close();
    }
  };

  const select = (id) => {
    close();
    triggerRef.current?.focus();
    onSelect(id);
  };

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <IconButton
        ref={triggerRef}
        label={label}
        icon={icon}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => (isOpen ? close() : openAt(FIRST))}
        onKeyDown={handleTriggerKeyDown}
      />
      {isOpen && (
        <ul
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-(--z-dropdown) mt-1 w-max min-w-48 rounded-xl border border-stroke bg-surface p-1 shadow-card"
        >
          {items.map(({ id, label: itemLabel, tone = MENU_ITEM_TONES.DEFAULT }) => (
            <li key={id} role="none">
              <button
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => select(id)}
                className={cn(
                  FOCUS_RING_CLASSES,
                  'w-full rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-surface-subtle focus-visible:bg-surface-subtle',
                  MENU_ITEM_TONE_CLASSES[tone],
                )}
              >
                {itemLabel}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
