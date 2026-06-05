import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

import { Cita } from '../core/models/cita.model';
import { CitasService } from '../core/services/citas.service';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  imports: [CommonModule, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel],
  standalone: true
})
export class CitasPage {
  citas: Cita[];

  constructor(private readonly citasService: CitasService) {
    this.citas = this.citasService.getAll();
  }
}
