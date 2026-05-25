import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Importamos los componentes de Ionic que vamos a usar
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon
  ],
  standalone: true
})
export class HomePage {

  constructor(private router: Router) {}

  // Ejemplo de navegación a otra sección
  irAMascotas() {
    this.router.navigate(['/mascotas']);
  }

  irACitas() {
    this.router.navigate(['/citas']);
  }

  irAConfiguracion() {
    this.router.navigate(['/configuracion']);
  }
}
