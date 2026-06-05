import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

import { Cuidador } from '../core/models/cuidador.model';
import { CuidadoresService } from '../core/services/cuidadores.service';

@Component({
  selector: 'app-cuidadores',
  templateUrl: './cuidadores.page.html',
  styleUrls: ['./cuidadores.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, CommonModule, FormsModule]
})
export class CuidadoresPage implements OnInit {
  cuidadores: Cuidador[] = [];

  constructor(private readonly cuidadoresService: CuidadoresService) { }

  ngOnInit() {
    this.cuidadores = this.cuidadoresService.getAll();
  }

}
