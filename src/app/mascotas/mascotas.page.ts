import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone';

import { Mascota } from '../core/models/mascota.model';
import { AuthService } from '../services/auth.service';
import { MascotasService } from '../core/services/mascotas.service';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    IonButton,
    IonContent,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonSelect,
    IonSelectOption
  ],
  standalone: true
})
export class MascotasPage {
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly mascotasService = inject(MascotasService);
  private readonly authService = inject(AuthService);

  mascotas: Mascota[] = [];
  mostrarFormulario = false;

  readonly mascotaForm = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40), Validators.pattern(/^[a-zA-ZÀ-ÿ\s]+$/)]],
    especie: ['', [Validators.required]],
    raza: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
    edad: [0, [Validators.required, Validators.min(0), Validators.max(30)]]
  });

  constructor() {
    this.mascotasService.items$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(mascotas => {
        this.mascotas = mascotas;
      });
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
  }

  guardarMascota(): void {
    if (this.mascotaForm.invalid) {
      this.mascotaForm.markAllAsTouched();
      return;
    }

    const formValue = this.mascotaForm.getRawValue();
    this.mascotasService.createMascota({
      nombre: formValue.nombre.trim(),
      especie: formValue.especie as Mascota['especie'],
      raza: formValue.raza.trim(),
      edad: Number(formValue.edad),
      propietario: this.authService.currentSession.usuario?.nombre ?? 'Usuario PetCare',
      notas: 'Registro creado desde la app'
    });

    this.mascotaForm.reset({
      nombre: '',
      especie: '',
      raza: '',
      edad: 0
    });
    this.mostrarFormulario = false;
  }

  campoInvalido(nombreCampo: 'nombre' | 'especie' | 'raza' | 'edad'): boolean {
    const control = this.mascotaForm.get(nombreCampo);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
