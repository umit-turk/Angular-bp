import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private router = inject(Router);
    private readonly TOKEN_KEY = 'auth_token';

    isLoggedIn(): boolean {
        return !!localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated(): Observable<boolean> {
        return of(this.isLoggedIn());
    }

    login(credentials: any): Observable<any> {
        // return this.api.post('/login', credentials);
        return of({ token: 'fake-jwt-token', user: { name: 'Demo User' } }).pipe(
            delay(1000), // Simulate network delay
            tap(response => {
                localStorage.setItem(this.TOKEN_KEY, response.token);
            })
        );
    }

    logout(): void {
        // return this.api.post('/logout', {});
        of(true).pipe(delay(500)).subscribe(() => {
            localStorage.removeItem(this.TOKEN_KEY);
            this.router.navigate(['/login']);
        });
    }
}
