// Fila de un gasto en una lista (Hoy y Historial): círculo con la inicial de
// la categoría en su color · nombre y nota · monto. La primera fila de una
// lista puede ir "destacada" (en negro), como en la referencia de diseño.
import { formatearMoneda } from '../utilidades/dinero.js';
import { formatearFechaCorta, hoyISO } from '../utilidades/fechas.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';

export function filaMovimiento(transaccion, nombreOrigen, { destacada = false } = {}) {
  const nombre = nombreOrigen || 'Categoría eliminada';
  const inicial = nombre.trim().charAt(0).toUpperCase() || '?';
  const fecha = transaccion.fecha === hoyISO() ? 'Hoy' : formatearFechaCorta(transaccion.fecha);
  const detalle = transaccion.nota ? `${transaccion.nota} · ${fecha}` : fecha;

  return `
    <div
      class="${destacada ? 'tarjeta-negra' : 'tarjeta'} movimiento"
      data-editar-transaccion="${transaccion.id}"
      style="cursor:pointer; --color-identidad: ${colorParaOrigen(transaccion.origenId)};"
    >
      <span class="avatar">${inicial}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${nombre}</p>
        <p class="movimiento__detalle">${detalle}</p>
      </div>
      <span class="movimiento__monto">−${formatearMoneda(transaccion.monto)}</span>
    </div>
  `;
}
