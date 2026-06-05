import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

import { Raza } from '../core/models/raza.model';
import { RazasService } from '../core/services/razas.service';

@Component({
  selector: 'app-razas',
  templateUrl: './razas.page.html',
  styleUrls: ['./razas.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, CommonModule, FormsModule]
})
export class RazasPage implements OnInit {
  razas: Raza[] = [];

  constructor(private readonly razasService: RazasService) { }

  ngOnInit() {
    this.razas = this.razasService.getAll();
  }

}
