import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service'; // <-- Ajusta la ruta según tu carpeta

// Importamos los componentes de Ionic (Añadimos IonInputPasswordToggle)
import {
  IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonInputPasswordToggle
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon,
    IonInputPasswordToggle, FormsModule // <-- Añadido aquí
  ],
  standalone: true
})
export class LoginPage {

  email: string = '';
  password: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  // Al ingresar, guardamos los datos reactivamente
  ingresar() {
    const correoDestino = this.email.trim() ? this.email : 'adrian@ejemplo.com';
    this.authService.login(correoDestino, 'Adrian Ruiz');
    this.router.navigate(['/home']);
  }

  // Al entrar como invitado, reseteamos el estado
  entrarComoInvitado() {
    this.authService.continueAsGuest();
    this.router.navigate(['/home']);
  }
}
