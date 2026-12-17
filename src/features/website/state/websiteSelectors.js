import { getRequestErrorCode, isRequestLoading } from '@/utils/state';

export const selectColor = (state) => state.color;
export const selectFont = (state) => state.font;
export const selectIsSaving = (state) => isRequestLoading(state.requests, 'saveTheme');
export const selectSaveErrorCode = (state) => getRequestErrorCode(state.requests, 'saveTheme');
