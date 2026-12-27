// Fila de un gasto en una lista agrupada (Hoy e Historial): círculo con la
// inicial de la categoría en su color · nombre y fecha · monto. Si el gasto
// es de hoy, la fecha va en naranja (como "Renews in 5 days" en la referencia).
import { formatearMoneda } from '../utilidades/dinero.js';
import { formatearFechaCorta, hoyISO } from '../utilidades/fechas.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';

export function filaMovimiento(transaccion, nombreOrigen) {
  const nombre = nombreOrigen || 'Categoría eliminada';
  const inicial = nombre.trim().charAt(0).toUpperCase() || '?';
  const esHoy = transaccion.fecha === hoyISO();
  const fecha = esHoy ? 'Hoy' : formatearFechaCorta(transaccion.fecha);

  return `
    <div
      class="fila-lista movimiento"
      data-editar-transaccion="${transaccion.id}"
      style="cursor:pointer; --color-identidad: ${colorParaOrigen(transaccion.origenId)};"
    >
      <span class="avatar">${inicial}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${transaccion.nota || nombre}</p>
        <p class="movimiento__detalle ${esHoy ? 'es-hoy' : ''}">${fecha}</p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${formatearMoneda(transaccion.monto)}</p>
        ${transaccion.nota ? `<p class="movimiento__detalle">${nombre}</p>` : ''}
      </div>
    </div>
  `;
}
