export interface Mascota {
  id: string;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Ave' | 'Otro';
  raza: string;
  edad: number;
  propietario: string;
  notas?: string;
}
