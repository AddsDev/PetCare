import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Importamos explícitamente TODOS los componentes Ionic usados en el HTML
import {
  IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon
} from '@ionic/angular/standalone';

// Importamos FormsModule para que funcione [(ngModel)]
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  // Registramos los componentes y módulos que se usan en el HTML
  imports: [
    IonContent, IonItem, IonLabel, IonInput, IonButton, IonIcon,
    FormsModule
  ],
  standalone: true
})
export class LoginPage {

  // ✅ Propiedades que se enlazan con [(ngModel)]
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  // ✅ Método para ingresar con credenciales
  ingresar() {
    console.log('Correo:', this.email, 'Contraseña:', this.password);
    // Aquí podrías poner lógica de autenticación real
    this.router.navigate(['/home']);
  }

  // ✅ Método para entrar como invitado
  entrarComoInvitado() {
    this.router.navigate(['/home']);
  }
}
