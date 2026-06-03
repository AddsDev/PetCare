import { Component } from '@angular/core';
// IMPORTACIÓN CLAVE: Router sirve para navegar por código y RouterLink para hacerlo directo desde el HTML
import { Router, RouterLink } from '@angular/router';          /* RouterLink viene de @angular/router */

/* Importamos los componentes de Ionic Standalone que vamos a usar en la vista */
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonIcon,
  IonButtons, IonFab, IonFabButton, IonTabs, IonTabBar, IonTabButton,
  IonLabel, IonRippleEffect, IonCard, IonCardContent, IonMenuButton,IonFooter  /* ← sin RouterLink aquí (es de Angular, no de Ionic) */
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true, // Declaramos que el componente es Standalone
  // REGISTRO OBLIGATORIO: Todos los componentes e inyecciones que use el HTML deben registrarse aquí
  imports: [
    IonLabel, IonTabButton, IonTabBar, IonTabs, IonFabButton, IonFab,
    IonButtons, IonContent, IonHeader, IonToolbar, IonTitle, IonButton,
    IonIcon, IonRippleEffect, IonCard, IonCardContent, IonMenuButton,
    RouterLink,IonFooter                                                       /* ← Habilita el uso de [routerLink] en el HTML */
  ]
})
export class HomePage {

  // El constructor inyecta el servicio Router global de Angular para permitir la navegación por funciones
  constructor(public router: Router) {}

  /* ==========================================
     MÉTODOS DE NAVEGACIÓN MANUAL (POR CÓDIGO)
     ========================================== */

  /* Navegación a Mascotas */
  irAMascotas() {
    this.router.navigate(['/mascotas']); // Redirige a la URL /mascotas configurada en app.routes.ts
  }

  /* Navegación a Cuidadores */
  irACuidadores() {
    this.router.navigate(['/cuidadores']); // Redirige a la URL /cuidadores configurada en app.routes.ts
  }

  /* Navegación a Razas */
  irARazas() {
    this.router.navigate(['/razas']); // Redirige a la URL /razas configurada en app.routes.ts
  }

  /* Navegación a Tutoriales */
  irATutoriales() {
    this.router.navigate(['/tutoriales']); // Redirige a la URL /tutoriales configurada en app.routes.ts
  }

  /* Navegación a Contacto Rápido */
  irAContactoRapido() {
    this.router.navigate(['/contacto-rapido']); // Redirige a la URL /contacto-rapido configurada en app.routes.ts
  }

  /* Navegación a Citas */
  irACitas() {
    this.router.navigate(['/citas']); // Redirige a la URL /citas configurada en app.routes.ts
  }

  /* Navegación a Configuración */
  irAConfiguracion() {
    this.router.navigate(['/configuracion']); // Redirige a la URL /configuracion configurada en app.routes.ts
  }

  /* ==========================================
     EFECTOS VISUALES INTERACTIVOS
     ========================================== */

  /* Control de efecto táctil en las cards: Se ejecuta al presionar (touchstart o mousedown) */
  onPress(event: Event) {
    const el = event.currentTarget as HTMLElement; // Captura el elemento HTML que sufrió el evento
    el.style.transform = 'scale(0.97)'; // Reduce sutilmente el tamaño para simular hundimiento
    el.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)'; // Atenúa la sombra
    el.style.backgroundColor = '#f0fafa'; // Cambia el fondo a un tono turquesa muy suave
  }

  /* Control de efecto táctil en las cards: Se ejecuta al soltar el clic o dedo (touchend o mouseup) */
  onRelease(event: Event) {
    const el = event.currentTarget as HTMLElement; // Captura el elemento HTML
    el.style.transform = 'scale(1)'; // Regresa el elemento a su tamaño original
    el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.07)'; // Restaura la sombra elegante por defecto
    el.style.backgroundColor = '#fff'; // Devuelve el fondo blanco original de la tarjeta
  }

}
