import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';
import CursosPage from '../views/registros/cursos.vue';
import EstudiantesPage from '../views/registros/estudiantes.vue';
import HorariosPage from '../views/registros/horarios.vue';
import LibrosPage from '../views/registros/libros.vue';
import MensajesPage from '../views/registros/mensaje.vue';
import UsuariosPage from '../views/registros/usuarios.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/cursos',
    name: 'Cursos',
    component: CursosPage,
  },
  {
    path: '/estudiantes',
    name: 'Estudiantes',
    component: EstudiantesPage,
  },
  {
    path: '/horarios',
    name: 'Horarios',
    component: HorariosPage,
  },
  {
    path: '/libros',
    name: 'Libros',
    component: LibrosPage,
  },
  {
    path: '/mensajes',
    name: 'Mensajes',
    component: MensajesPage,
  },
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: UsuariosPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
