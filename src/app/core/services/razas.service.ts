import { Injectable } from '@angular/core';

import { Raza } from '../models/raza.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';

const RAZAS_MOCK: Raza[] = [
  {
    id: 'raz-1',
    nombre: 'Labrador Retriever',
    especie: 'Perro',
    descripcion: 'Raza sociable, inteligente y muy adaptable al hogar.',
    nivelEnergia: 'Alto'
  },
  {
    id: 'raz-2',
    nombre: 'Persa',
    especie: 'Gato',
    descripcion: 'Gato tranquilo, hogareno y de cuidados esteticos frecuentes.',
    nivelEnergia: 'Bajo'
  }
];

@Injectable({
  providedIn: 'root'
})
export class RazasService extends BaseLocalStorageService<Raza> {
  constructor(storage: BrowserStorageService) {
    super(storage, 'petcare.razas', RAZAS_MOCK);
  }
}
