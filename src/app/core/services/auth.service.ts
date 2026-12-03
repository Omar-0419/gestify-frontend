import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { AuthResponse, User } from "../models/user.model";
import { catchError, firstValueFrom, Observable, of, tap } from "rxjs";
import { API_URL } from "../config/api.config";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  name: string;
}

@Injectable({
  providedIn: "root",
}) /**marca una clase como inyectable y la registra automáticamente como un proveedor en el inyector raíz de la aplicación. */
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _user = signal<User | null>(null);
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(
    () => this._user() !== null
  ); /**Con esta propiedad guardamos la información de si el usuario está logueado o no */
  readonly isAdmin = computed(() => this._user()?.role === "admin");

  async restoreSession(): Promise<void> {
    const user = await firstValueFrom(
      this.http
        .get<User>(`${API_URL}/users/me`)
        .pipe(catchError(() => of(null)))
    );
    this._user.set(user);
  }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${API_URL}/auth/login`, payload)
      .pipe(tap((res) => this._user.set(res.user)));
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${API_URL}/auth/register`, payload)
      .pipe(tap((res) => this._user.set(res.user)));
  }

  logout(): void {
    this.http
      .post(`${API_URL}/auth/logout`, {})
      .pipe(catchError(() => of(null)))
      .subscribe(() => this.clearSession());
  }

  /** Limpia el estado local y manda al login (también lo usa el interceptor ante un 401). */
  clearSession(): void {
    this._user.set(null);
    this.router.navigate(['/login']);
  }
}
