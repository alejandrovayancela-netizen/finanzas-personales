// Barra de navegación flotante (pastilla negra) con 5 pestañas, solo íconos.
// El botón "+" de registro rápido vive al lado, aparte (ver main.js),
// porque tiene que estar visible sin importar en qué pestaña esté el usuario.
import { ICONOS } from '../utilidades/iconos.js';

const PESTANAS = [
  { id: 'hoy', href: '#', icono: 'inicio', etiqueta: 'Hoy' },
  { id: 'categorias', href: '#/categorias', icono: 'categorias', etiqueta: 'Categorías' },
  { id: 'metas', href: '#/metas', icono: 'metas', etiqueta: 'Metas' },
  { id: 'resumen', href: '#/resumen', icono: 'resumen', etiqueta: 'Resumen' },
  { id: 'ajustes', href: '#/ajustes', icono: 'ajustes', etiqueta: 'Ajustes' },
];

export function pintarNavegacion(idActivo) {
  const nav = document.getElementById('nav-inferior');
  if (!nav) return;

  nav.innerHTML = PESTANAS.map(
    (pestana) => `
      <a
        class="nav-inferior__item ${pestana.id === idActivo ? 'activo' : ''}"
        href="${pestana.href}"
        aria-label="${pestana.etiqueta}"
        ${pestana.id === idActivo ? 'aria-current="page"' : ''}
      >${ICONOS[pestana.icono]}</a>
    `
  ).join('');
}
