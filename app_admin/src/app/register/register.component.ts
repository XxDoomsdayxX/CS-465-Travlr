import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  formError = '';
  successMessage = '';
  loading = false;
  submitted = false;

  model = {
    name: '',
    email: '',
    password: '',
    confirm: '',
    terms: false
  };

  constructor(
    private auth: AuthenticationService,
    private router: Router
  ) { }

  submit(): void {
    this.submitted = true;
    this.formError = '';
    this.successMessage = '';

    // Basic checks per wireframe
    if (!this.model.name || !this.model.email || !this.model.password || !this.model.confirm) {
      this.formError = 'Please fill out all required fields.';
      return;
    }
    if (this.model.password.length < 12) {
      this.formError = 'Password must be at least 12 characters.';
      return;
    }
    if (this.model.password !== this.model.confirm) {
      this.formError = 'Passwords do not match.';
      return;
    }
    if (!this.model.terms) {
      this.formError = 'You must agree to the Terms of Use and Privacy Policy.';
      return;
    }

    // If your AuthenticationService exposes register(user, password),
    // this will create the account and store the JWT (like login).
    const user: User = { name: this.model.name, email: this.model.email };
    this.loading = true;

    this.auth.register(user, this.model.password).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Account created! You can now log in.';
        // small pause so they see the message, then go to Login
        setTimeout(() => this.router.navigate(['/login']), 800);
      },
      error: (err) => {
        this.loading = false;
        const status = err?.status;
        const body = (err?.error && (err.error.message || err.error)) || '';

        if (status === 400) {
          this.formError = typeof body === 'string' ? body : 'Unable to register. Check your details.';
        } else if (status === 409 || ('' + body).includes('E11000')) {
          this.formError = 'An account with that email already exists.';
        } else {
          this.formError = 'Registration failed. Please try again.';
        }
      }
    });
  }
}
