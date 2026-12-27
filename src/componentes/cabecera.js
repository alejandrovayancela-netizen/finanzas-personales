// Piezas del panel negro de arriba (el "hero"), que comparten todas las
// pantallas: la fila con los dos círculos y el título, y la cifra grande.
import { formatearMoneda } from '../utilidades/dinero.js';
import { ICONOS } from '../utilidades/iconos.js';

/**
 * Fila de arriba del panel negro: círculo izquierdo · título · círculo derecho.
 * Si no se pasa "izquierda", va el logo "$" de la app.
 */
export function barraHero({ titulo, izquierda, derecha = '' }) {
  return `
    <div class="hero__barra">
      ${izquierda ?? '<span class="circulo circulo--logo" aria-hidden="true">$</span>'}
      <p class="hero__titulo">${titulo}</p>
      ${derecha || '<span></span>'}
    </div>
  `;
}

/** Círculo con ícono que lleva a otra pantalla (o es un botón si no hay href). */
export function circulo({ icono, etiqueta, href, id }) {
  if (href) {
    return `<a class="circulo" href="${href}" aria-label="${etiqueta}">${ICONOS[icono]}</a>`;
  }
  return `<button class="circulo" type="button" id="${id}" aria-label="${etiqueta}">${ICONOS[icono]}</button>`;
}

/** Botón "volver" para las pantallas que cuelgan de otra (Historial, Suscripciones). */
export function circuloVolver(href) {
  return circulo({ icono: 'atras', etiqueta: 'Volver', href });
}

/**
 * Cifra grande del panel negro, con el "$" más chico y los centavos en gris,
 * como en la referencia: "$ 126.300,00".
 */
export function cifraHero(monto) {
  const texto = formatearMoneda(monto); // ej. "$1.234,56" o "-$12,00"
  const negativo = texto.startsWith('-');
  const sinSigno = texto.replace('-', '').replace('$', '');
  const [enteros, decimales] = sinSigno.split(',');
  return `
    <p class="hero__cifra">${negativo ? '−' : ''}<span class="moneda">$</span>${enteros}<span class="decimales">,${decimales}</span></p>
  `;
}
