import { Component,inject} from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule,Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { login } from '../state/auth.actions';
import { AuthState } from '../state/auth.reducer';
import { CommonModule } from '@angular/common';
import { selectAuthError, selectAuthLoading } from '../state/auth.selectors';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  loading$: Observable<boolean> = this.store.select(selectAuthLoading);
  error$: Observable<string | null> = this.store.select(selectAuthError);
  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });
  constructor(private router: Router) {
    // Redirect after successful login can be handled here by subscribing to token or auth success
    this.store.select(state => state.auth.token)
      .pipe(filter(token => !!token))
      .subscribe(() => this.router.navigate(['/dashboard']));  // Change route as needed
  }
  onSubmit() {
    if (this.loginForm.valid) {
      const username = this.loginForm.get('username')?.value ?? '';
const password = this.loginForm.get('password')?.value ?? '';

this.store.dispatch(login({ username: String(username), password: String(password) }));
    }
  }
}
