import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Usuario {
  nombre: string;
  correo: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Inicializa leyendo el localStorage por si el usuario refresca el navegador
  private usuarioSubject = new BehaviorSubject<Usuario | null>(
    JSON.parse(localStorage.getItem('usuarioLogueado') || 'null')
  );

  // Este es el "canal" que el AppComponent va a escuchar de forma activa
  usuario$ = this.usuarioSubject.asObservable();

  login(correo: string, nombre: string) {
    const usuario: Usuario = { nombre, correo };
    localStorage.setItem('usuarioLogueado', JSON.stringify(usuario));
    this.usuarioSubject.next(usuario); // Avisa a toda la app inmediatamente
  }

  logout() {
    localStorage.removeItem('usuarioLogueado');
    this.usuarioSubject.next(null); // Resetea el estado (vuelve a Invitado)
  }
}
