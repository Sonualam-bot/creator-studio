import { TIME_UNIT_DIGITS } from '@/utils/constants';

/** 9 → "09" */
export const padTimeUnit = (value) => String(value).padStart(TIME_UNIT_DIGITS, '0');
