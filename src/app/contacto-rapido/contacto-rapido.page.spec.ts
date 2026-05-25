import { ComponentFixture, TestBed } from '@angular/core/testing'; // Utilidades de Angular para pruebas unitarias
import { ContactoRapidoPage } from './contacto-rapido.page'; // Importa el componente a probar
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular/standalone'; // Importa los componentes Ionic usados en el HTML

describe('ContactoRapidoPage', () => { // Grupo de pruebas para ContactoRapidoPage
  let component: ContactoRapidoPage; // Instancia del componente
  let fixture: ComponentFixture<ContactoRapidoPage>; // Entorno de prueba del componente

  beforeEach(async () => { // Se ejecuta antes de cada prueba
    await TestBed.configureTestingModule({ // Configura el entorno de pruebas
      imports: [ContactoRapidoPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon] // Importa el componente y los módulos necesarios
    }).compileComponents(); // Compila los componentes

    fixture = TestBed.createComponent(ContactoRapidoPage); // Crea una instancia del componente
    component = fixture.componentInstance; // Obtiene la instancia
    fixture.detectChanges(); // Detecta cambios iniciales
  });

  it('should create', () => { // Prueba básica: el componente se crea correctamente
    expect(component).toBeTruthy(); // Verifica que la instancia exista
  });
});
