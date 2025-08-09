import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../auth.service'; // Your service handling API calls
import { login, loginSuccess, loginFailure } from './auth.actions';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  constructor(private actions$: Actions, private authService: AuthService) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ username, password }) => {
        console.log('Effect triggered for login'); // ✅ Debug log
        return this.authService.login(username, password).pipe(
          map(response => {
            const { token, username } = response.user;
            console.log('Login success in effect', response.user); // ✅ Debug log
            return AuthActions.loginSuccess({ token, username });
          }),
          catchError(error => {
            console.log('Login failed in effect', error.message); // ✅ Debug log
            return of(AuthActions.loginFailure({ error: error.message }));
          })
        );
      })
    )
  );
  
}
