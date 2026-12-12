import { SAY } from '../src/i18n';

/** Whether the text of the app has this key, in both languages. */
export const i18nHas = (key: string): boolean => {
  const v = (SAY as Record<string, { af?: string; en?: string }>)[key];
  return Boolean(v && v.af && v.en);
};
