import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon, IonFabButton, IonList, IonItem } from '@ionic/angular/standalone';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  imports: [IonItem, IonList, IonFabButton, IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon],
  standalone: true
})
export class MascotasPage {}
