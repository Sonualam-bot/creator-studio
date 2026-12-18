import { cn } from '@/utils/cn';
import { FOCUS_RING_CLASSES } from '../focusRing';
import { toTabId, toTabPanelId } from './tabIds';

/**
 * The active panel of a `Tabs` list, linked to its tab by id. Focusable, so keyboard users can
 * Tab from the tab list into the panel.
 * @param {object} props
 * @param {string} props.idPrefix  same as the Tabs `idPrefix`
 * @param {string} props.activeId
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 */
export function TabPanel({ idPrefix, activeId, children, className }) {
  return (
    <div
      role="tabpanel"
      id={toTabPanelId(idPrefix, activeId)}
      aria-labelledby={toTabId(idPrefix, activeId)}
      tabIndex={0}
      className={cn('rounded-2xl', FOCUS_RING_CLASSES, className)}
    >
      {children}
    </div>
  );
}
