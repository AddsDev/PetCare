import { Injectable } from '@angular/core';

import { Cita } from '../models/cita.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';

const CITAS_MOCK: Cita[] = [
  {
    id: 'cit-1',
    mascotaId: 'mas-1',
    fecha: '2026-06-10T09:00',
    motivo: 'Vacunacion anual',
    profesional: 'Dra. Camila Torres',
    estado: 'Confirmada'
  },
  {
    id: 'cit-2',
    mascotaId: 'mas-2',
    fecha: '2026-06-14T15:30',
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

  getSortedByDate(): Cita[] {
    return [...this.getAll()].sort(
      (first, second) => new Date(first.fecha).getTime() - new Date(second.fecha).getTime()
    );
  }

  createCita(data: Omit<Cita, 'id' | 'estado'>): Cita {
    const cita: Cita = {
      id: `cit-${crypto.randomUUID()}`,
      estado: 'Programada',
      ...data
    };

    this.add(cita);
    return cita;
  }
}
