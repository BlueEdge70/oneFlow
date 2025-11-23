import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Auth, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';

@Component({
      selector: 'app-login',
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule],
      templateUrl: './login.component.html',
      styleUrls: ['./login.component.scss']
})
export class LoginComponent {
      private fb = inject(FormBuilder);
      private authService = inject(AuthService);
      private auth = inject(Auth)
      private router = inject(Router);

      isSignUpUser: boolean = false;

      loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
      });

      errorMessage: string | null = null;

      async onSubmit() {
            if (this.loginForm.valid) {
                  const { email, password } = this.loginForm.value;
                  try {
                        await this.authService.login(email!, password!);
                        this.router.navigate(['/']);
                  } catch (error: any) {
                        this.errorMessage = error.message;
                  }
            }
      }

      // Placeholder for social login methods
      loginWithGoogle() {
            const provider = new GoogleAuthProvider();
            return signInWithPopup(this.auth, provider);
      }

      async onGithubLogin() {
            console.log('GitHub login clicked');
            // Implement GitHub login logic here
      }
}
