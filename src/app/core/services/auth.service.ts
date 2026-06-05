import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

import { AuthSession } from '../models/auth-session.model';
import { BrowserStorageService } from './browser-storage.service';

const AUTH_STORAGE_KEY = 'petcare.auth.session';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly guestSession: AuthSession = {
    tipo: 'guest',
    usuario: null
  };

  private readonly sessionSubject = new BehaviorSubject<AuthSession>(
    this.storage.getItem<AuthSession>(AUTH_STORAGE_KEY) ?? this.guestSession
  );

  readonly session$ = this.sessionSubject.asObservable();
  readonly usuario$ = this.session$.pipe(map(session => session.usuario));

  constructor(private readonly storage: BrowserStorageService) {
    this.sessionSubject.subscribe(session => {
      this.storage.setItem(AUTH_STORAGE_KEY, session);
    });
  }

  get currentSession(): AuthSession {
    return this.sessionSubject.value;
  }

  login(correo: string, nombre: string): void {
    this.updateSession({
      tipo: 'authenticated',
      usuario: { nombre, correo }
    });
  }

  continueAsGuest(): void {
    this.updateSession(this.guestSession);
  }

  logout(): void {
    this.continueAsGuest();
  }

  isAuthenticated(): boolean {
    return this.currentSession.tipo === 'authenticated';
  }

  isGuest(): boolean {
    return this.currentSession.tipo === 'guest';
  }

  private updateSession(session: AuthSession): void {
    this.sessionSubject.next(session);
  }
}
