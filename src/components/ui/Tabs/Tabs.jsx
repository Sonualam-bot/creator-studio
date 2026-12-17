import { useRef } from 'react';
import { cn } from '@/utils/cn';
import { FOCUS_RING_CLASSES } from '../focusRing';
import { KEYS } from '@/utils/constants';

const NEXT_KEYS = Object.freeze({ [KEYS.ARROW_RIGHT]: 1, [KEYS.ARROW_LEFT]: -1 });

/**
 * Segmented tab list (WAI-ARIA tabs with automatic activation: arrow keys, Home and End move
 * focus and select). The caller renders only the active panel, with
 * `id` = `${idPrefix}-panel-${tab.id}` and `aria-labelledby` = `${idPrefix}-tab-${tab.id}`.
 * @param {object} props
 * @param {string} props.label  accessible name of the tab list
 * @param {string} props.idPrefix
 * @param {Array<{ id: string, label: string, icon?: import('react').ReactNode }>} props.tabs
 * @param {string} props.activeId
 * @param {(id: string) => void} props.onSelect
 * @param {string} [props.className]
 */
export function Tabs({ label, idPrefix, tabs, activeId, onSelect, className }) {
  const listRef = useRef(null);

  const targetIndex = (key) => {
    if (key === KEYS.HOME) return 0;
    if (key === KEYS.END) return tabs.length - 1;
    const step = NEXT_KEYS[key];
    if (!step) return null;
    const index = tabs.findIndex((tab) => tab.id === activeId);
    return (index + step + tabs.length) % tabs.length;
  };

  const handleKeyDown = (event) => {
    const index = targetIndex(event.key);
    if (index === null) return;
    event.preventDefault();
    const next = tabs[index];
    if (next.id === activeId) return;
    onSelect(next.id);
    listRef.current?.querySelector(`#${CSS.escape(`${idPrefix}-tab-${next.id}`)}`)?.focus();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn('inline-flex gap-1 rounded-xl border border-stroke bg-surface p-1', className)}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            id={`${idPrefix}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={isActive ? `${idPrefix}-panel-${tab.id}` : undefined}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            className={cn(
              FOCUS_RING_CLASSES,
              'inline-flex h-9 items-center gap-2 rounded-lg px-4.5 text-sm font-semibold transition-colors',
              isActive
                ? 'bg-primary text-on-primary'
                : 'font-medium text-content-subtle hover:text-content',
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
