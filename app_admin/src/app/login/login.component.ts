import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public formError: string = '';
  submitted = false;
  loading = false;

  credentials = {
    email: '',
    password: '' 
  }

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit(): void {
  }

  public onLoginSubmit(): void {
    this.submitted = true;
    this.formError = '';
    if (!this.credentials.email || !this.credentials.password) {
      this.formError = 'All fields are required, please try again';
      return;
    }

    this.doLogin();
  }

  private doLogin(): void {
    let newUser = {
      name: '',
      email: this.credentials.email
    } as User;
    this.loading = true;

   // console.log('LoginComponent::doLogin'); 
   // console.log(this.credentials); 
    this.authenticationService.login(newUser, this.credentials.password)
      .subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['']);
        },
        error: (err) => {
          this.loading = false;

          const status = err?.status;
          const msg = (err?.error?.message || '').toLowerCase();

          if (status === 401) {
            if (msg.includes('not found') || msg.includes('no user')) {
              this.formError = 'No account found for that email. Try Sign Up.';
            } else {
              this.formError = 'Email or password is incorrect.';
            }
          } else if (status === 400) {
            this.formError = 'Email and password are required.';
          } else if (status === 404) {
            this.formError = 'Authentication service error. Please try again.';
          } else {
            this.formError = 'Unable to log in. Please try again.';
          }
        }
      });
  }
}
