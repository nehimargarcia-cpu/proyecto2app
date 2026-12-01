import { calendar, chatbubbleEllipses, library, people, peopleCircle, school, settings } from 'ionicons/icons';

export const menuItems = [
  {
    nombre: 'Usuarios',
    icono: peopleCircle,
    ruta: '/usuarios',
    color: '#7C3AED',
  },
  {
    nombre: 'Estudiantes',
    icono: people,
    ruta: '/estudiantes',
    color: '#0891B2',
  },
  {
    nombre: 'Libros',
    icono: library,
    ruta: '/libros',
    color: '#059669',
  },
  {
    nombre: 'Cursos',
    icono: school,
    ruta: '/cursos',
    color: '#4F46E5',
  },
  {
    nombre: 'Horarios',
    icono: calendar,
    ruta: '/horarios',
    color: '#D97706',
  },
  {
    nombre: 'Mensajes',
    icono: chatbubbleEllipses,
    ruta: '/mensajes',
    color: '#E11D48',
  },
];
