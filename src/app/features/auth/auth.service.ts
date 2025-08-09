import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Mock login method: returns user object if username/password are correct, else error
  login(username: string, password: string): Observable<{ user: any }> {
    // Replace this mock with real API call later
    if (username === 'admin' && password === '123') {
      // Simulate HTTP delay
      return of({ user: { id: 1, username: 'admin', token: 'fake-jwt-token' } }).pipe(delay(1000));
    } else {
      return throwError(() => new Error('Invalid username or password')).pipe(delay(1000));
    }
  }
}
