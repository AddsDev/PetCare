export interface Raza {
  id: string;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Ave' | 'Otro';
  descripcion: string;
  nivelEnergia: 'Bajo' | 'Medio' | 'Alto';
}
