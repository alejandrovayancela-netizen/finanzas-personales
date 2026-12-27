// Revisión mensual de gastos fijos: por cada uno, preguntar si de verdad
// se usa y conviene, y dar la opción de borrarlo ahí mismo si la respuesta
// es no. Pensado para hacerse una vez al mes, cuando ya cobraste.
import { listarCategorias, borrarCategoria } from '../datos/categorias.js';
import { obtenerConfiguracion, guardarConfiguracion } from '../datos/configuracion.js';
import { obtenerInfoCiclo } from '../logica/motorPresupuesto.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';
import { barraHero, circuloVolver, cifraHero } from '../componentes/cabecera.js';

export async function renderSuscripciones(contenedor) {
  const [categorias, , infoCiclo] = await Promise.all([
    listarCategorias(),
    obtenerConfiguracion(),
    obtenerInfoCiclo(),
  ]);

  const fijas = categorias.filter((c) => c.tipo === 'fija');
  const totalFijas = fijas.reduce((s, c) => s + c.monto, 0);

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({ titulo: 'Suscripciones', izquierda: circuloVolver('#/resumen') })}
        <p class="hero__etiqueta" style="margin-top: 32px;">Pagas en fijos cada mes</p>
        ${cifraHero(totalFijas)}
        <p class="hero__sub" style="max-width: 300px; margin: 6px auto 0;">
          ¿Lo usaste este mes? ¿Te ayuda a ganar dinero o a mejorar? Si no, bórralo de una vez.
        </p>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">Tus gastos fijos</h3></div>
        ${fijas.map(tarjetaSuscripcion).join('') || '<div class="tarjeta texto-tenue">No tienes categorías fijas todavía.</div>'}

        <button class="btn btn-principal btn-grande btn-bloque" id="btn-terminar-revision" style="margin-top: 24px;">
          Ya revisé todo esto
        </button>
      </div>
    </div>
  `;

  contenedor.querySelectorAll('[data-borrar-suscripcion]').forEach((boton) => {
    boton.addEventListener('click', async () => {
      const id = boton.dataset.borrarSuscripcion;
      const categoria = fijas.find((c) => c.id === id);
      const confirmado = window.confirm(`¿Borrar "${categoria.nombre}"? Esto cancela el seguimiento de este gasto fijo en la app.`);
      if (!confirmado) return;
      await borrarCategoria(id);
      boton.closest('.tarjeta').remove();
    });
  });

  contenedor.querySelector('#btn-terminar-revision').addEventListener('click', async () => {
    if (infoCiclo) {
      await guardarConfiguracion({ ultimaRevisionSuscripcionesCicloId: infoCiclo.ciclo.id });
    }
    window.location.hash = '#/resumen';
  });
}

function tarjetaSuscripcion(categoria) {
  return `
    <div class="tarjeta" style="--color-identidad: ${colorParaOrigen(categoria.id)};">
      <div class="movimiento" style="padding: 0;">
        <span class="avatar">${categoria.nombre.trim().charAt(0).toUpperCase()}</span>
        <div class="movimiento__texto">
          <p class="movimiento__titulo">${categoria.nombre}</p>
          <p class="movimiento__detalle">¿La sigues usando y te conviene?</p>
        </div>
        <span class="movimiento__monto">${formatearMoneda(categoria.monto)}</span>
      </div>
      <button class="btn btn-peligro btn-chico btn-bloque" data-borrar-suscripcion="${categoria.id}" style="margin-top: 12px;">
        No, cancelar / borrar esta
      </button>
    </div>
  `;
}
