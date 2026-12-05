import { Capacitor } from '@capacitor/core';

/** True inside the installed Android app (as opposed to the website). */
export const isApp = Capacitor.isNativePlatform();

/** Where the app's own files (pictures, voice) are. */
export const BASE: string = import.meta.env.BASE_URL;
