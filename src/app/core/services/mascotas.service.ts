import { Injectable } from '@angular/core';

import { Mascota } from '../models/mascota.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';

const MASCOTAS_MOCK: Mascota[] = [
  {
    id: 'mas-1',
    nombre: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    edad: 4,
    propietario: 'Adrian Ruiz',
    notas: 'Vacunas al dia'
  },
  {
    id: 'mas-2',
    nombre: 'Milo',
    especie: 'Gato',
    raza: 'Siames',
    edad: 2,
    propietario: 'Adrian Ruiz',
    notas: 'Control anual pendiente'
  }
];

@Injectable({
  providedIn: 'root'
})
export class MascotasService extends BaseLocalStorageService<Mascota> {
  constructor(storage: BrowserStorageService) {
    super(storage, 'petcare.mascotas', MASCOTAS_MOCK);
  }

  createMascota(data: Omit<Mascota, 'id'>): Mascota {
    const mascota: Mascota = {
      id: `mas-${crypto.randomUUID()}`,
      ...data
    };

    this.add(mascota);
    return mascota;
  }
}
