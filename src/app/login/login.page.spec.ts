import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Importamos los componentes standalone de Ionic que se usan en el HTML
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  // Registramos explícitamente los componentes que se usan en esta página
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonLabel, IonItem, IonInput],
  standalone: true
})
export class LoginPage {

  constructor(private router: Router) {}

  // Método documentado: permite entrar como invitado
  entrarComoInvitado() {
    // Navega directamente al Home (Figura 2)
    this.router.navigate(['/home']);
  }
}
