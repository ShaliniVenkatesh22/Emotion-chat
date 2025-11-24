import { InjectionToken } from '@angular/core';

export interface AppTheme {
    happy: string;
    sad: string;
    angry: string;
    calm: string;
    love: string;
}


export const APP_THEME = new InjectionToken<AppTheme>('APP_THEME');