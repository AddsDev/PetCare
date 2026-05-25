import { Routes } from '@angular/router'; // Importa el tipo Routes para definir las rutas de la aplicación

export const routes: Routes = [ // Exporta el arreglo de rutas que Angular usará
  {
    path: '', // Ruta raíz (cuando no se escribe nada en la URL)
    loadComponent: () => import('./home/home.page') // Importa dinámicamente la página Home
      .then(m => m.HomePage) // Carga el componente HomePage
  },
  {
    path: 'contacto-rapido', // Ruta accesible desde la URL /contacto-rapido
    loadComponent: () => import('./contacto-rapido/contacto-rapido.page') // Importa dinámicamente la página Contacto Rápido
      .then(m => m.ContactoRapidoPage) // Carga el componente ContactoRapidoPage
  },
  {
    path: 'login', // Ruta para la pantalla de Login
    loadComponent: () => import('./login/login.page')
      .then(m => m.LoginPage)
  },
  {
    path: 'mascotas', // Ruta para la pantalla de Mascotas
    loadComponent: () => import('./mascotas/mascotas.page')
      .then(m => m.MascotasPage)
  },
  {
    path: 'citas', // Ruta para la pantalla de Citas
    loadComponent: () => import('./citas/citas.page')
      .then(m => m.CitasPage)
  },
  {
    path: 'configuracion', // Ruta para la pantalla de Configuración
    loadComponent: () => import('./configuracion/configuracion.page')
      .then(m => m.ConfiguracionPage)
  }
];
