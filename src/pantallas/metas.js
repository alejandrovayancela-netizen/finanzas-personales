// Pantalla de Metas de ahorro: el Fondo de Emergencia siempre va primero
// (se calcula solo, como 1 mes de tus esenciales actuales), y debajo tus
// metas personalizadas en el orden en que se van a financiar. La meta que
// se está llenando ahora mismo va destacada en negro.
import { obtenerMetasConProgreso } from '../logica/motorMetas.js';
import { crearMeta, editarMeta, borrarMeta, moverMeta } from '../datos/metas.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { formatearFechaLarga } from '../utilidades/fechas.js';
import { refrescar } from '../router.js';
import { barraHero, panelPrincipal } from '../componentes/cabecera.js';
import { ICONOS } from '../utilidades/iconos.js';

export async function renderMetas(contenedor) {
  const metas = await obtenerMetasConProgreso();
  const ahorroMensual = metas[0]?.ahorroMensual ?? 0;
  const indiceEnCurso = metas.findIndex((m) => !m.completado);

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({ titulo: 'Metas de ahorro' })}
        ${panelPrincipal({ icono: 'ahorro', etiqueta: 'Ahorras cada mes', monto: ahorroMensual })}
        <p class="hero__sub" style="margin: 12px 4px 0; font-size: 14px;">Se llena primero la meta de arriba; al completarse, sigue la siguiente.</p>
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-meta">${ICONOS.mas}Nueva meta</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">En orden de prioridad</h3></div>
        ${metas.map((meta, indice) => tarjetaMeta(meta, indice, metas.length, indice === indiceEnCurso)).join('')}
      </div>
    </div>
  `;

  contenedor.querySelector('#btn-nueva-meta').addEventListener('click', () => abrirFormulario(null));

  contenedor.querySelectorAll('[data-editar-meta]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const meta = metas.find((m) => m.id === boton.dataset.editarMeta);
      abrirFormulario(meta);
    });
  });

  contenedor.querySelectorAll('[data-mover]').forEach((boton) => {
    boton.addEventListener('click', async () => {
      await moverMeta(boton.dataset.mover, boton.dataset.direccion);
      await refrescar();
    });
  });
}

function tarjetaMeta(meta, indice, total, enCurso) {
  const porcentaje = meta.objetivo > 0 ? Math.min(100, (meta.asignado / meta.objetivo) * 100) : 0;
  const esMovible = !meta.esFondoEmergencia;

  return `
    <div class="${enCurso ? 'tarjeta-destacada' : 'tarjeta'}">
      <div class="tarjeta__cabecera">
        <span class="eyebrow">${meta.esFondoEmergencia ? 'Prioridad 1 · recomendado' : `Prioridad ${indice + 1}`}${enCurso ? ' · llenándose ahora' : ''}</span>
        ${meta.completado ? '<span class="badge badge-verde">Completado</span>' : `<span class="eyebrow">${Math.round(porcentaje)}%</span>`}
      </div>
      <p style="font-size: 20px; font-weight: 700; letter-spacing: -0.3px; margin-top: 4px;">${meta.nombre}</p>

      <div class="tarjeta__cifras">
        <span class="cifra-media">${formatearMoneda(meta.asignado)}</span>
        <span class="texto-tenue">de ${formatearMoneda(meta.objetivo)}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${meta.completado ? '' : 'es-acento'}" style="width: ${porcentaje}%;"></div>
      </div>

      ${
        !meta.completado
          ? `<p class="tarjeta__nota">
              ${meta.mesesEstimados === null ? 'Configura tu ahorro mensual para estimar una fecha.' : meta.mesesEstimados === 0 ? 'Ya está financiada.' : `Faltan ${formatearMoneda(meta.faltante)} · lo completarías en ${meta.mesesEstimados} mes${meta.mesesEstimados === 1 ? '' : 'es'} (${formatearFechaLarga(meta.fechaEstimada)})`}
            </p>`
          : ''
      }

      ${
        meta.fechaObjetivoUsuario
          ? `<p class="tarjeta__nota" style="margin-top: 4px;">
              Tu fecha objetivo: ${formatearFechaLarga(meta.fechaObjetivoUsuario)}
              ${meta.comparacionFecha === 'a-tiempo' ? ' — vas a tiempo ✓' : ''}
              ${meta.comparacionFecha === 'atrasado' ? ' — al ritmo actual llegarías tarde' : ''}
            </p>`
          : ''
      }

      ${
        esMovible
          ? `<div style="display:flex; gap:8px; margin-top: 14px;">
              <button class="btn-icono" data-editar-meta="${meta.id}" aria-label="Editar meta">${ICONOS.editar}</button>
              ${indice > 0 ? `<button class="btn-icono" data-mover="${meta.id}" data-direccion="arriba" aria-label="Subir prioridad">${ICONOS.subir}</button>` : ''}
              ${indice < total - 1 ? `<button class="btn-icono" data-mover="${meta.id}" data-direccion="abajo" aria-label="Bajar prioridad">${ICONOS.bajar}</button>` : ''}
            </div>`
          : ''
      }
    </div>
  `;
}

function abrirFormulario(metaExistente) {
  const esEdicion = metaExistente !== null;
  const fondo = document.createElement('div');
  fondo.className = 'panel-fondo';
  fondo.innerHTML = `
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${esEdicion ? 'Editar meta' : 'Nueva meta'}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${ICONOS.cerrar}</button>
      </div>

      <form id="form-meta">
        <div class="campo">
          <label>Nombre</label>
          <input type="text" id="campo-nombre" required maxlength="40" value="${esEdicion ? metaExistente.nombre : ''}" placeholder="Ej: Laptop para trabajar" />
        </div>

        <div class="campo">
          <label>Precio</label>
          <input type="number" id="campo-precio" required min="0" step="0.01" value="${esEdicion ? metaExistente.precioObjetivo : ''}" />
        </div>

        <div class="campo">
          <label>Fecha objetivo (opcional)</label>
          <input type="date" id="campo-fecha" value="${esEdicion && metaExistente.fechaObjetivo ? metaExistente.fechaObjetivo : ''}" />
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        ${
          esEdicion
            ? `<button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-meta" style="margin-top: 12px;">Borrar meta</button>`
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

  fondo.querySelector('#form-meta').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const datos = {
      nombre: fondo.querySelector('#campo-nombre').value.trim(),
      precioObjetivo: parseFloat(fondo.querySelector('#campo-precio').value) || 0,
      fechaObjetivo: fondo.querySelector('#campo-fecha').value || null,
    };

    if (esEdicion) {
      await editarMeta(metaExistente.id, datos);
    } else {
      await crearMeta(datos);
    }

    fondo.remove();
    await refrescar();
  });

  const btnBorrar = fondo.querySelector('#btn-borrar-meta');
  if (btnBorrar) {
    btnBorrar.addEventListener('click', async () => {
      const confirmado = window.confirm(`¿Borrar la meta "${metaExistente.nombre}"? Esto no se puede deshacer.`);
      if (!confirmado) return;
      await borrarMeta(metaExistente.id);
      fondo.remove();
      await refrescar();
    });
  }
}
