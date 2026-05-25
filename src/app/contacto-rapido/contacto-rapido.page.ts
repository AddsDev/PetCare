import { Component } from '@angular/core'; // Importa el decorador Component de Angular
import { Browser } from '@capacitor/browser'; // Importa el plugin Browser de Capacitor para abrir enlaces externos
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular/standalone'; // Importa los componentes de Ionic como Standalone

@Component({
  selector: 'app-contacto-rapido', // Nombre del selector que se usará en el HTML
  templateUrl: './contacto-rapido.page.html', // Ruta al archivo de plantilla HTML
  styleUrls: ['./contacto-rapido.page.scss'], // Ruta al archivo de estilos SCSS
  standalone: true, // Indica que es un componente independiente (sin necesidad de AppModule)
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon] // Declara los componentes Ionic usados en el HTML
})
export class ContactoRapidoPage { // Clase principal del componente

  constructor() {} // Constructor vacío, no se inicializa nada especial

  llamarUrgencias() { // Función para llamar a urgencias
    window.open('tel:123', '_system'); // Abre la app de teléfono con el número 123
  }

  abrirWhatsApp() { // Función para abrir WhatsApp
    window.open('https://wa.me/573201112233', '_system'); // Abre un chat directo en WhatsApp con el número indicado
  }

  async abrirWeb() { // Función para abrir una página web
    await Browser.open({ url: 'https://www.petcare.com' }); // Abre el enlace en el navegador nativo con Capacitor
  }

  cancelar() { // Función para cancelar y volver atrás
    window.history.back(); // Regresa a la página anterior en el historial
  }
}
