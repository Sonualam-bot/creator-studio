import { useState } from 'react';
import { useAvailabilityActions } from '../state';

/**
 * C42: switching away from `guardedTab` with unsaved changes asks first.
 * @param {{ initialTab: string, guardedTab: string, isDirty: boolean, saveChanges: () => Promise<boolean> }} params
 */
export function useTabGuard({ initialTab, guardedTab, isDirty, saveChanges }) {
  const { discardChanges } = useAvailabilityActions();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [pendingTab, setPendingTab] = useState(null);

  const switchToPending = () => {
    setActiveTab(pendingTab);
    setPendingTab(null);
  };

  return {
    activeTab,
    selectTab: (tabId) => {
      if (activeTab === guardedTab && tabId !== guardedTab && isDirty) setPendingTab(tabId);
      else setActiveTab(tabId);
    },
    dialog: {
      isOpen: pendingTab !== null,
      onDiscard: () => {
        discardChanges();
        switchToPending();
      },
      onSave: async () => {
        if (await saveChanges()) switchToPending();
      },
      onStay: () => setPendingTab(null),
    },
  };
}
