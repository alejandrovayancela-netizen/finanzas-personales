// Pantalla de Categorías: crear, editar y borrar las categorías de gasto
// esencial (Internet, Comida, etc.), y marcarlas como Fija o Variable.
import {
  listarCategorias,
  crearCategoria,
  editarCategoria,
  borrarCategoria,
} from '../datos/categorias.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { refrescar } from '../router.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';
import { barraHero, panelPrincipal } from '../componentes/cabecera.js';
import { ICONOS } from '../utilidades/iconos.js';

let contenedorActual = null;

export async function renderCategorias(contenedor) {
  contenedorActual = contenedor;
  const categorias = await listarCategorias();
  const totalMensual = categorias.reduce((s, c) => s + c.monto, 0);

  const fijas = categorias.filter((c) => c.tipo === 'fija').length;
  const variables = categorias.length - fijas;

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({ titulo: 'Categorías' })}
        ${panelPrincipal({
          etiqueta: 'Esenciales al mes',
          monto: totalMensual,
          secundario: { icono: 'categorias', etiqueta: 'Tus categorías', valor: `${fijas} fija${fijas === 1 ? '' : 's'} · ${variables} variable${variables === 1 ? '' : 's'}` },
        })}
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-categoria">${ICONOS.mas}Nueva categoría</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion">
          <h3 class="seccion__titulo">Tus categorías</h3>
          <span class="texto-tenue" style="font-size: 13px;">Toca una para editarla</span>
        </div>
        ${categorias.length ? `<div class="lista">${categorias.map(filaCategoria).join('')}</div>` : '<div class="tarjeta texto-tenue">Todavía no tienes categorías.</div>'}
      </div>
    </div>
  `;

  contenedor.querySelector('#btn-nueva-categoria').addEventListener('click', () => abrirFormulario(null));
  contenedor.querySelectorAll('[data-editar]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const categoria = categorias.find((c) => c.id === boton.dataset.editar);
      abrirFormulario(categoria);
    });
  });
}

function filaCategoria(categoria) {
  return `
    <div class="fila-lista movimiento" data-editar="${categoria.id}" style="cursor:pointer; --color-identidad: ${colorParaOrigen(categoria.id)};">
      <span class="avatar">${categoria.nombre.trim().charAt(0).toUpperCase()}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${categoria.nombre}</p>
        <p class="movimiento__detalle">${categoria.tipo === 'fija' ? 'Fija · pago único' : 'Variable · por semana'}</p>
      </div>
      <span class="movimiento__monto">${formatearMoneda(categoria.monto)}</span>
    </div>
  `;
}

function abrirFormulario(categoriaExistente) {
  const esEdicion = categoriaExistente !== null;
  const fondo = document.createElement('div');
  fondo.className = 'panel-fondo';
  fondo.innerHTML = `
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${esEdicion ? 'Editar categoría' : 'Nueva categoría'}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${ICONOS.cerrar}</button>
      </div>

      <form id="form-categoria">
        <div class="campo">
          <label>Nombre</label>
          <input type="text" id="campo-nombre" required maxlength="40" value="${esEdicion ? categoriaExistente.nombre : ''}" />
        </div>

        <div class="campo">
          <label>Monto mensual</label>
          <input type="number" id="campo-monto" required min="0" step="0.01" value="${esEdicion ? categoriaExistente.monto : ''}" />
        </div>

        <div class="campo">
          <label>Tipo</label>
          <div class="campo-radios">
            <label>
              <input type="radio" name="tipo" value="fija" ${esEdicion && categoriaExistente.tipo === 'fija' ? 'checked' : ''} />
              <span>Fija (pago único)</span>
            </label>
            <label>
              <input type="radio" name="tipo" value="variable" ${!esEdicion || categoriaExistente.tipo === 'variable' ? 'checked' : ''} />
              <span>Variable (por semana)</span>
            </label>
          </div>
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        ${
          esEdicion
            ? `<button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-categoria" style="margin-top: 12px;">Borrar categoría</button>`
            : ''
        }
      </form>
    </div>
  `;

  document.body.appendChild(fondo);

  fondo.querySelector('#btn-cerrar-form').addEventListener('click', () => fondo.remove());
  fondo.addEventListener('click', (evento) => {
    if (evento.target === fondo) fondo.remove();
  });

  fondo.querySelector('#form-categoria').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const datos = {
      nombre: fondo.querySelector('#campo-nombre').value.trim(),
      monto: parseFloat(fondo.querySelector('#campo-monto').value) || 0,
      tipo: fondo.querySelector('input[name="tipo"]:checked').value,
    };

    if (esEdicion) {
      await editarCategoria(categoriaExistente.id, datos);
    } else {
      await crearCategoria(datos);
    }

    fondo.remove();
    await refrescar();
  });

  const btnBorrar = fondo.querySelector('#btn-borrar-categoria');
  if (btnBorrar) {
    btnBorrar.addEventListener('click', async () => {
      const confirmado = window.confirm(`¿Borrar la categoría "${categoriaExistente.nombre}"? Esto no se puede deshacer.`);
      if (!confirmado) return;
      await borrarCategoria(categoriaExistente.id);
      fondo.remove();
      await refrescar();
    });
  }
}
