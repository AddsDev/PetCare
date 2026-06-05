export interface Usuario {
  nombre: string;
  correo: string;
}

export type SessionType = 'authenticated' | 'guest';

export interface AuthSession {
  tipo: SessionType;
  usuario: Usuario | null;
}
