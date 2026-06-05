import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap, catchError, of } from 'rxjs';

import { AuthSession } from '../models/auth-session.model';
import { BrowserStorageService } from './browser-storage.service';
import { TokenStorageService } from './token-storage.service';
import { environment } from '../../../environments/environment';

const AUTH_STORAGE_KEY = 'petcare.auth.session';

interface LoginResponse {
  id: number;
  nombre: string;
  email: string;
  access_token: string;
  refresh_token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly guestSession: AuthSession = { tipo: 'guest', usuario: null };

  private readonly sessionSubject = new BehaviorSubject<AuthSession>(
    this.storage.getItem<AuthSession>(AUTH_STORAGE_KEY) ?? this.guestSession
  );

  readonly session$ = this.sessionSubject.asObservable();
  readonly usuario$ = this.session$.pipe(map(s => s.usuario));

  constructor(
    private readonly storage: BrowserStorageService,
    private readonly tokenStorage: TokenStorageService,
    private readonly http: HttpClient
  ) {
    this.sessionSubject.subscribe(session => this.storage.setItem(AUTH_STORAGE_KEY, session));
  }

  get currentSession(): AuthSession { return this.sessionSubject.value; }

  login(correo: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/usuarios/login`, { email: correo, password }).pipe(
      tap(res => {
        this.tokenStorage.saveTokens(res.access_token, res.refresh_token);
        this.updateSession({ tipo: 'authenticated', usuario: { nombre: res.nombre, correo: res.email } });
      }),
      map(() => true),
      catchError(() => of(false))
    );
  }

  loginAsGuest(): void {
    this.updateSession(this.guestSession);
  }

  logout(): void {
    const refreshToken = this.tokenStorage.getRefreshToken();
    if (refreshToken) {
      this.http.post(`${environment.apiUrl}/usuarios/logout`, { refresh_token: refreshToken })
        .pipe(catchError(() => of(null)))
        .subscribe();
    }
    this.tokenStorage.clearTokens();
    this.updateSession(this.guestSession);
  }

  isAuthenticated(): boolean { return this.currentSession.tipo === 'authenticated'; }
  isGuest(): boolean         { return this.currentSession.tipo === 'guest'; }

  private updateSession(session: AuthSession): void {
    this.sessionSubject.next(session);
  }
}
