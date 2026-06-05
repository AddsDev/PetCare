import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonNote,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone';

import { Cita } from '../core/models/cita.model';
import { Mascota } from '../core/models/mascota.model';
import { CitasService } from '../core/services/citas.service';
import { MascotasService } from '../core/services/mascotas.service';

function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }

  return new Date(control.value).getTime() > Date.now()
    ? null
    : { pastDate: true };
}

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonButton,
    IonContent,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonNote,
    IonSelect,
    IonSelectOption
  ],
  standalone: true
})
export class CitasPage {
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly citasService = inject(CitasService);
  private readonly mascotasService = inject(MascotasService);

  citas: Cita[] = [];
  mascotas: Mascota[] = [];
  mostrarModal = false;

  readonly citaForm = this.formBuilder.nonNullable.group({
    mascotaId: ['', [Validators.required]],
    fecha: ['', [Validators.required, futureDateValidator]],
    motivo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80)]],
    profesional: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]]
  });

  constructor() {
    this.citasService.items$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.citas = this.citasService.getSortedByDate();
      });

    this.mascotasService.items$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(mascotas => {
        this.mascotas = mascotas;
      });
  }

  abrirModal(): void {
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.citaForm.reset({
      mascotaId: '',
      fecha: '',
      motivo: '',
      profesional: ''
    });
  }

  guardarCita(): void {
    if (this.citaForm.invalid) {
      this.citaForm.markAllAsTouched();
      return;
    }

    const formValue = this.citaForm.getRawValue();
    this.citasService.createCita({
      mascotaId: formValue.mascotaId,
      fecha: formValue.fecha,
      motivo: formValue.motivo.trim(),
      profesional: formValue.profesional.trim()
    });

    this.cerrarModal();
  }

  nombreMascota(mascotaId: string): string {
    return this.mascotas.find(mascota => mascota.id === mascotaId)?.nombre ?? 'Mascota no disponible';
  }

  formatearFecha(fecha: string): string {
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(fecha));
  }

  campoInvalido(nombreCampo: 'mascotaId' | 'fecha' | 'motivo' | 'profesional'): boolean {
    const control = this.citaForm.get(nombreCampo);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
