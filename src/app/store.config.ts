// src/app/store.config.ts
import { provideState, provideStore } from '@ngrx/store';
import { authReducer, AUTH_FEATURE_KEY } from './features/auth/state/auth.reducer';

export const storeConfig = [
  provideStore(),
  provideState(AUTH_FEATURE_KEY, authReducer),
];
