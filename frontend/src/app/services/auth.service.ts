import { Injectable, inject } from '@angular/core';
import { Auth, authState, signInWithEmailAndPassword, signOut, User, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
      providedIn: 'root'
})
export class AuthService {
      private auth: Auth = inject(Auth);
      user$: Observable<User | null> = authState(this.auth);

      constructor() { }

      login(email: string, password: string) {
            return signInWithEmailAndPassword(this.auth, email, password);
      }

      register(email: string, password: string) {
            return createUserWithEmailAndPassword(this.auth, email, password);
      }

      logout() {
            return signOut(this.auth);
      }
}
