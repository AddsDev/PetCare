import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon],
  standalone: true
})
export class CitasPage {}
