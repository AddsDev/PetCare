import { Injectable } from '@angular/core';

import { Cita } from '../models/cita.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';

const CITAS_MOCK: Cita[] = [
  {
    id: 'cit-1',
    mascotaId: 'mas-1',
    fecha: '2026-06-10 09:00',
    motivo: 'Vacunacion anual',
    profesional: 'Dra. Camila Torres',
    estado: 'Confirmada'
  },
  {
    id: 'cit-2',
    mascotaId: 'mas-2',
    fecha: '2026-06-14 15:30',
    motivo: 'Revision general',
    profesional: 'Dr. Mateo Perez',
    estado: 'Programada'
  }
];

@Injectable({
  providedIn: 'root'
})
export class CitasService extends BaseLocalStorageService<Cita> {
  constructor(storage: BrowserStorageService) {
    super(storage, 'petcare.citas', CITAS_MOCK);
  }
}
