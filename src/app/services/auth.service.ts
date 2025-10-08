import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export interface LoginCredentials {
  username: string;
  password: string;
  email?: string;
  expiresInMins?: number;
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'https://dummyjson.com/auth/login';
  private readonly STORAGE_KEY = 'auth_user';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.API_URL, {
      ...credentials,
      expiresInMins: 30
    }).pipe(
      tap(response => {
        this.setUserData(response);
      })
    );
  }

  setUserData(userData: AuthResponse): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userData));
  }

  getUserData(): AuthResponse | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    console.log(data,'kkkkk')
    return data ? JSON.parse(data) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getUserData();
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.router.navigate(['/auth/login']);
  }
}
