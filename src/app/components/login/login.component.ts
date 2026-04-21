import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  loginForm: FormGroup;
  requestToken: string | undefined;
  isLoading: boolean = false;
  error: string | undefined;

  
  constructor(private fb: FormBuilder, private loginService: LoginService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  login(): void {
    this.isLoading = true;
    this.error = undefined;

    if (this.loginForm.valid) {
      const username = this.loginForm.get('username')?.value;
      const password = this.loginForm.get('password')?.value;

      this.loginService.getRequestToken().subscribe(
        (response) => {
          this.requestToken = response.request_token;

          this.loginService.login(username, password, response.request_token).subscribe(
            (loginResponse) => {
              console.log('SUCCESS', loginResponse);
              this.isLoading = false;
              this.router.navigate(['/films'])
              this.loginService.setLoginStatus(true); // Set login status to true upon successful login

              // Handle successful login, e.g., navigate to another page
            },
            (error) => {
              console.error('ERROR', error);
              this.isLoading = false;
              this.error = 'Login failed. Please check your credentials.';
            }
          );
        },
        (error) => {
          console.error(error);
          this.isLoading = false;
          this.error = 'Failed to obtain request token.';
        }
      );
    } else {
      this.isLoading = false;
      this.error = 'Please enter both username and password.';
    }
  }
}