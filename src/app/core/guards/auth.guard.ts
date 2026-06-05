import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = async (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const alertController = inject(AlertController);

  if (authService.isAuthenticated()) {
    return true;
  }

  const alert = await alertController.create({
    header: 'Acceso restringido',
    message: 'Debes iniciar sesión para utilizar esta funcionalidad',
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel'
      },
      {
        text: 'Ir al login',
        handler: () => {
          void router.navigate(['/login'], {
            queryParams: { redirectTo: state.url }
          });
        }
      }
    ]
  });

  await alert.present();
  return false;
};
