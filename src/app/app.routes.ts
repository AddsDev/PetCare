// IMPORTACIONES: Trae la interfaz Routes desde el núcleo del enrutador de Angular
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// DEFINICIÓN DE RUTAS: Arreglo global que le dice a la app qué componente mostrar según la URL
export const routes: Routes = [
  {
    path: '', // Ruta raíz: Cuando el usuario abre la aplicación por primera vez sin escribir nada en la URL
    redirectTo: 'login', // Redirección automática: Envía al usuario directo a la pantalla de acceso
    pathMatch: 'full' // Coincidencia exacta: Aplica la redirección solo si la ruta está completamente vacía
  },
  {
    path: 'login', // Ruta de acceso para inicio de sesión
    loadComponent: () => import('./login/login.page') // Carga perezosa (Lazy Loading): Carga el archivo solo cuando se visita la ruta
      .then(m => m.LoginPage) // Extrae la clase del componente LoginPage una vez importado
  },
  {
    path: 'home', // Ruta del panel principal o tablero de la aplicación
    loadComponent: () => import('./home/home.page') // Carga perezosa del componente Home
      .then(m => m.HomePage)
  },
  {
    path: 'contacto-rapido', // Ruta para el botón de acción inmediata de emergencias o soporte
    loadComponent: () => import('./contacto-rapido/contacto-rapido.page')
      .then(m => m.ContactoRapidoPage)
  },
  {
    path: 'mascotas', // Ruta para la gestión del listado de animales del usuario
    canActivate: [authGuard],
    loadComponent: () => import('./mascotas/mascotas.page')
      .then(m => m.MascotasPage)
  },
  {
    path: 'mascotas/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./mascota-detalle/mascota-detalle.page')
      .then(m => m.MascotaDetallePage)
  },
  {
    path: 'citas', // Ruta para el control del calendario y citas veterinarias o estéticas
    canActivate: [authGuard],
    loadComponent: () => import('./citas/citas.page')
      .then(m => m.CitasPage)
  },
  {
    path: 'configuracion', // Ruta para los ajustes generales de la cuenta del usuario
    canActivate: [authGuard],
    loadComponent: () => import('./configuracion/configuracion.page')
      .then(m => m.ConfiguracionPage)
  },
  {
    path: 'cuidadores', // Ruta para el buscador o catálogo de profesionales de cuidado animal
    loadComponent: () => import('./cuidadores/cuidadores.page')
      .then( m => m.CuidadoresPage)
  },
  {
    path: 'razas', // Ruta para la enciclopedia o biblioteca informativa sobre razas de mascotas
    loadComponent: () => import('./razas/razas.page')
      .then( m => m.RazasPage)
  },
  {
    path: 'tutoriales', // Ruta para la sección educativa con guías paso a paso
    loadComponent: () => import('./tutoriales/tutoriales.page')
      .then( m => m.TutorialesPage)
  }
];
