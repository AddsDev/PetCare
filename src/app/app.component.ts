import { Component, OnInit, OnDestroy } from '@angular/core'; // <-- Importamos OnInit y OnDestroy
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar,
  IonContent, IonList, IonItem, IonIcon, IonLabel, MenuController, IonMenuButton
} from '@ionic/angular/standalone';
import { AuthService, Usuario } from './services/auth.service'; // <-- Importa el servicio y la interfaz
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    CommonModule, IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar,
    IonContent, IonList, IonItem, IonIcon, IonLabel, RouterLink, IonMenuButton
  ]
})
export class AppComponent implements OnInit, OnDestroy { // <-- Implementamos el ciclo de vida

  usuarioLogueado: Usuario | null = null; // Variable que usará tu HTML en el @if
  private authSub!: Subscription;

  // Inyectamos el AuthService
  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // ¡Oídos atentos! Nos suscribimos al canal de autenticación
    this.authSub = this.authService.usuario$.subscribe(user => {
      this.usuarioLogueado = user;
    });
  }

  ngOnDestroy() {
    // Buena práctica: destruimos la suscripción al desmontar para evitar fugas de memoria
    if (this.authSub) {
      this.authSub.unsubscribe();
    }
  }

  /* =================================================================
    ¡EL FIX DEFINITIVO PARA EL EFECTO FANTASMA!
    ================================================================= */
  esRutaActiva(ruta: string): boolean {
    return this.router.url === ruta;
  }

  cerrarMenu() {
    this.menuCtrl.close();
  }
}
