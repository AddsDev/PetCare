import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonContent, IonIcon } from '@ionic/angular/standalone';

import { Mascota } from '../core/models/mascota.model';
import { MascotasService } from '../core/services/mascotas.service';

@Component({
  selector: 'app-mascota-detalle',
  templateUrl: './mascota-detalle.page.html',
  styleUrls: ['./mascota-detalle.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonButton, IonCard, IonCardContent, IonContent, IonIcon]
})
export class MascotaDetallePage {
  private readonly route = inject(ActivatedRoute);
  private readonly mascotasService = inject(MascotasService);

  readonly mascota: Mascota | undefined = this.mascotasService.getById(
    this.route.snapshot.paramMap.get('id') ?? ''
  );
}
