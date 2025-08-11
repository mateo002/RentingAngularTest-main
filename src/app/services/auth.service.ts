import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'token';
  private roleKey = 'role';
  private emailKey = 'email';

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiBaseUrl}/auth/login`, { email, password }).pipe(
      tap((res) => {
        // Some backends return token + role/email; others only token (JWT).
        const token = res.token || res.accessToken || null;
        if (token) {
          localStorage.setItem(this.tokenKey, token);
          // try to extract role/email from response, fallback to token payload
          const role = res.role || this.extractFromToken(token, 'role');
          const mail = res.email || this.extractFromToken(token, 'email') || email;
          if (role) localStorage.setItem(this.roleKey, role);
          if (mail) localStorage.setItem(this.emailKey, mail);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.emailKey);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  getEmail(): string | null {
    return localStorage.getItem(this.emailKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private extractFromToken(token: string, field: string): string | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload[field] || null;
    } catch (e) {
      return null;
    }
  }
}