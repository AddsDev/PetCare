import { Injectable } from '@angular/core';

import { Cuidador } from '../models/cuidador.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';

const CUIDADORES_MOCK: Cuidador[] = [
  {
    id: 'cui-1',
    nombre: 'Laura Mendoza',
    especialidad: 'Paseos y cuidado diario',
    ciudad: 'Bogota',
    telefono: '+57 320 111 2233',
    disponible: true
  },
  {
    id: 'cui-2',
    nombre: 'Carlos Rios',
    especialidad: 'Apoyo veterinario basico',
    ciudad: 'Medellin',
    telefono: '+57 310 444 8899',
    disponible: false
  }
];

@Injectable({
  providedIn: 'root'
})
export class CuidadoresService extends BaseLocalStorageService<Cuidador> {
  constructor(storage: BrowserStorageService) {
    super(storage, 'petcare.cuidadores', CUIDADORES_MOCK);
  }
}
