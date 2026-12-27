// Piezas de la zona de arriba (el "hero"), que comparten todas las
// pantallas: la fila con el título grande y los círculos, y las cifras.
import { formatearMoneda } from '../utilidades/dinero.js';
import { ICONOS } from '../utilidades/iconos.js';

/**
 * Fila de arriba: (botón volver opcional) · título grande · círculo derecho.
 */
export function barraHero({ titulo, izquierda = '', derecha = '' }) {
  return `
    <div class="hero__barra">
      ${izquierda}
      <h1 class="hero__titulo">${titulo}</h1>
      ${derecha}
    </div>
  `;
}

/** Círculo con ícono que lleva a otra pantalla (o es un botón si no hay href). */
export function circulo({ icono, etiqueta, href, id, extraClase = '' }) {
  if (href) {
    return `<a class="circulo ${extraClase}" href="${href}" aria-label="${etiqueta}">${ICONOS[icono]}</a>`;
  }
  return `<button class="circulo ${extraClase}" type="button" id="${id}" aria-label="${etiqueta}">${ICONOS[icono]}</button>`;
}

/** Botón "volver" para las pantallas que cuelgan de otra (Historial, Suscripciones). */
export function circuloVolver(href) {
  return circulo({ icono: 'atras', etiqueta: 'Volver', href, extraClase: 'circulo--volver' });
}

/** Cifra grande en negrita: "$ 175,91". */
export function cifraHero(monto) {
  const texto = formatearMoneda(monto); // ej. "$1.234,56" o "-$12,00"
  const negativo = texto.startsWith('-');
  const sinSigno = texto.replace('-', '').replace('$', '');
  return `<p class="hero__cifra">${negativo ? '−' : ''}<span class="moneda">$</span>${sinSigno}</p>`;
}

/**
 * Tarjeta de vidrio con la cifra principal de la pantalla.
 * "secundario" (opcional) va debajo de una línea divisoria: { icono, etiqueta, valor }.
 */
export function panelPrincipal({ icono = 'calendario', etiqueta, monto, secundario }) {
  return `
    <div class="panel-principal">
      <p class="hero__etiqueta">${ICONOS[icono]}${etiqueta}</p>
      ${cifraHero(monto)}
      ${
        secundario
          ? `<div class="hero__divisor"></div>
             <p class="hero__etiqueta">${ICONOS[secundario.icono || 'calendario']}${secundario.etiqueta}</p>
             <p class="hero__sub"><strong>${secundario.valor}</strong></p>`
          : ''
      }
    </div>
  `;
}
