/** Ids that link a tab to its panel (aria-controls / aria-labelledby). */
export const toTabId = (idPrefix, id) => `${idPrefix}-tab-${id}`;
export const toTabPanelId = (idPrefix, id) => `${idPrefix}-panel-${id}`;
