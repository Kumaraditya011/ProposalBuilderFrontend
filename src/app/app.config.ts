import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app-routing.module';  // <-- use this path
import { storeConfig } from './store.config';
import { provideEffects } from '@ngrx/effects';
import { AuthEffects } from './features/auth/state/auth.effects';
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), 
    ...storeConfig,
    provideEffects(AuthEffects),
  ]
};
