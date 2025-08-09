import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
export const AUTH_FEATURE_KEY = 'auth';
export interface AuthState {
  token: string | null;
  username: string | null;
  error: string | null;
  loading: boolean;
}

export const initialAuthState: AuthState = {
  token: null,
  username: null,
  error: null,
  loading: false,
};

export const authReducer = createReducer(
  initialAuthState,

  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(AuthActions.loginSuccess, (state, { token, username }) => ({
    ...state,
    token,
    username,
    loading: false,
    error: null,
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),
  on(AuthActions.logout, (state) => ({
    ...state,
    token: null,
    username: null,
    error: null,
    loading: false,
  })),
);
