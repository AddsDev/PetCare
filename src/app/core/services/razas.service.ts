import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, tap, of } from 'rxjs';

import { Raza } from '../models/raza.model';
import { BaseLocalStorageService } from './base-local-storage.service';
import { BrowserStorageService } from './browser-storage.service';
import { environment } from '../../../environments/environment';

const RAZAS_MOCK: Raza[] = [
  { id: 'raz-1', nombre: 'Labrador Retriever', especie: 'Perro', descripcion: 'Raza sociable, inteligente y muy adaptable al hogar.', nivelEnergia: 'Alto' },
  { id: 'raz-2', nombre: 'Persa', especie: 'Gato', descripcion: 'Gato tranquilo, hogareno y de cuidados esteticos frecuentes.', nivelEnergia: 'Bajo' }
];

@Injectable({ providedIn: 'root' })
export class RazasService extends BaseLocalStorageService<Raza> {

  constructor(storage: BrowserStorageService, private readonly http: HttpClient) {
    super(storage, 'petcare.razas', RAZAS_MOCK);
    this.sincronizarDesdeApi();
  }

  private sincronizarDesdeApi(): void {
    this.http.get<Raza[]>(`${environment.apiUrl}/razas`).pipe(
      tap(razas => this.saveAll(razas)),
      catchError(() => of(null))
    ).subscribe();
  }

  getByEspecie(especie: string): Raza[] {
    return this.getAll().filter(r => r.especie === especie);
  }
}
