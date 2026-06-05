import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of } from 'rxjs';

import { Cita } from '../models/cita.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';
import { environment } from '../../../environments/environment';

const CITAS_MOCK: Cita[] = [
  { id: 'cit-1', mascotaId: 'mas-1', fecha: '2026-06-10T09:00', motivo: 'Vacunacion anual', profesional: 'Dra. Camila Torres', estado: 'Confirmada' },
  { id: 'cit-2', mascotaId: 'mas-2', fecha: '2026-06-14T15:30', motivo: 'Revision general', profesional: 'Dr. Mateo Perez', estado: 'Programada' }
];

@Injectable({ providedIn: 'root' })
export class CitasService extends BaseLocalStorageService<Cita> {

  constructor(storage: BrowserStorageService, private readonly http: HttpClient) {
    super(storage, 'petcare.citas', CITAS_MOCK);
  }

  getSortedByDate(): Cita[] {
    return [...this.getAll()].sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());
  }

  createCita(data: Omit<Cita, 'id' | 'estado'>): Cita {
    const cita: Cita = { id: `cit-${crypto.randomUUID()}`, estado: 'Programada', ...data };
    this.http.post<Cita>(`${environment.apiUrl}/citas`, cita).pipe(catchError(() => of(null))).subscribe();
    this.add(cita);
    return cita;
  }

  deleteCita(id: string): void {
    this.remove(id);
    this.http.delete(`${environment.apiUrl}/citas/${id}`).pipe(catchError(() => of(null))).subscribe();
  }
}
