import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

import { Mascota } from '../core/models/mascota.model';
import { MascotasService } from '../core/services/mascotas.service';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  imports: [CommonModule, IonItem, IonList, IonContent, IonButton, IonIcon, IonLabel],
  standalone: true
})
export class MascotasPage {
  mascotas: Mascota[];

  constructor(private readonly mascotasService: MascotasService) {
    this.mascotas = this.mascotasService.getAll();
  }
}
