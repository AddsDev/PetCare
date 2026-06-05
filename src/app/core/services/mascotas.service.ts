import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, tap, of } from 'rxjs';

import { Mascota } from '../models/mascota.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';
import { environment } from '../../../environments/environment';

const MASCOTAS_MOCK: Mascota[] = [
  { id: 'mas-1', nombre: 'Luna', especie: 'Perro', raza: 'Golden Retriever', edad: 4, propietario: 'Adrian Ruiz', notas: 'Vacunas al dia' },
  { id: 'mas-2', nombre: 'Milo', especie: 'Gato', raza: 'Siames', edad: 2, propietario: 'Adrian Ruiz', notas: 'Control anual pendiente' }
];

@Injectable({ providedIn: 'root' })
export class MascotasService extends BaseLocalStorageService<Mascota> {

  constructor(storage: BrowserStorageService, private readonly http: HttpClient) {
    super(storage, 'petcare.mascotas', MASCOTAS_MOCK);
    this.sincronizarDesdeApi();
  }

  private sincronizarDesdeApi(): void {
    this.http.get<Mascota[]>(`${environment.apiUrl}/mascotas`).pipe(
      tap(mascotas => this.saveAll(mascotas)),
      catchError(() => of(null))
    ).subscribe();
  }

  createMascota(data: Omit<Mascota, 'id'>): Mascota {
    const mascota: Mascota = { id: `mas-${crypto.randomUUID()}`, ...data };
    this.http.post<Mascota>(`${environment.apiUrl}/mascotas`, mascota).pipe(
      catchError(() => of(null))
    ).subscribe();
    this.add(mascota);
    return mascota;
  }

  deleteMascota(id: string): void {
    this.remove(id);
    this.http.delete(`${environment.apiUrl}/mascotas/${id}`).pipe(catchError(() => of(null))).subscribe();
  }
}
