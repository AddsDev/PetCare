import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonItem, IonLabel, IonInput, IonButton, IonInputPasswordToggle
} from '@ionic/angular/standalone';

import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, IonItem, IonLabel, IonInput, IonButton, IonInputPasswordToggle, FormsModule],
  standalone: true
})
export class LoginPage {
  email    = '';
  password = '';

  constructor(private readonly router: Router, private readonly authService: AuthService) {}

  ingresar(): void {
    this.authService.login(this.email.trim(), this.password).subscribe(ok => {
      if (ok) void this.router.navigate(['/home']);
    });
  }

  entrarComoInvitado(): void {
    this.authService.loginAsGuest();
    void this.router.navigate(['/home']);
  }
}
