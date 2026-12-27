// Pantalla de Resumen: a dónde se fue la plata. Alterna entre "Semana"
// (las categorías con presupuesto semanal, tal cual las vive el semáforo)
// y "Mes" (todo el ciclo, con comparación contra el mes anterior).
// El selector Semana/Mes y el total gastado viven en el panel negro.
import { obtenerInfoCiclo, obtenerEstadoCompleto } from '../logica/motorPresupuesto.js';
import { calcularResumenMensual, generarConsejo } from '../logica/resumenMensual.js';
import { calcularGastosHormiga } from '../logica/gastosHormiga.js';
import { listarTransacciones } from '../datos/transacciones.js';
import { obtenerConfiguracion } from '../datos/configuracion.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { hoyISO } from '../utilidades/fechas.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';
import { barraHero, circulo, cifraHero } from '../componentes/cabecera.js';

let vistaActual = 'mes'; // 'semana' | 'mes'

const circuloHistorial = () => circulo({ icono: 'historial', etiqueta: 'Historial de gastos', href: '#/historial' });

export async function renderResumen(contenedor) {
  const infoCiclo = await obtenerInfoCiclo();

  if (!infoCiclo) {
    contenedor.innerHTML = `
      <div class="pantalla">
        <header class="hero">
          ${barraHero({ titulo: 'Resumen', derecha: circuloHistorial() })}
          <p class="hero__etiqueta" style="margin-top: 32px;">Modo seguimiento</p>
          <p class="hero__sub" style="max-width: 300px; margin: 8px auto 0;">
            Confirma tu primer día de cobro desde "Hoy" para empezar a ver tu resumen semanal y mensual.
          </p>
          <div class="hero__acciones">
            <a class="btn-relieve" href="#/historial">Ver historial completo</a>
          </div>
        </header>
      </div>
    `;
    return;
  }

  // Se calcula todo primero y se pinta de una sola vez (así no "parpadea").
  const datos = vistaActual === 'semana' ? await datosVistaSemana(infoCiclo) : await datosVistaMes(infoCiclo);

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({ titulo: 'Resumen', derecha: circuloHistorial() })}
        <div class="segmentado">
          <button data-vista="semana" class="${vistaActual === 'semana' ? 'activo' : ''}">Esta semana</button>
          <button data-vista="mes" class="${vistaActual === 'mes' ? 'activo' : ''}">Este mes</button>
        </div>
        <p class="hero__etiqueta">${datos.etiqueta}</p>
        ${cifraHero(datos.gastado)}
        <p class="hero__sub">de ${formatearMoneda(datos.presupuestado)} presupuestados</p>
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">${datos.presupuestado - datos.gastado >= 0 ? 'Te queda' : 'Te pasaste por'}</p>
            <p class="cuadro__valor">${formatearMoneda(Math.abs(datos.presupuestado - datos.gastado))}</p>
          </div>
          <div class="cuadro">
            <p class="cuadro__etiqueta">Semana del ciclo</p>
            <p class="cuadro__valor">${infoCiclo.semanaActual.numero} de ${infoCiclo.semanas.length}</p>
          </div>
        </div>
      </header>

      <div class="cuerpo">${datos.html}</div>
    </div>
  `;

  contenedor.querySelectorAll('[data-vista]').forEach((boton) => {
    boton.addEventListener('click', async () => {
      if (vistaActual === boton.dataset.vista) return;
      vistaActual = boton.dataset.vista;
      await renderResumen(contenedor);
    });
  });
}

async function datosVistaSemana(infoCiclo) {
  const estadoCompleto = await obtenerEstadoCompleto();
  const sobregasto = (f) => f.gastado - f.presupuesto;
  const filas = [...estadoCompleto.conSemaforo].sort((a, b) => sobregasto(b) - sobregasto(a));

  return {
    etiqueta: `Gastado en la semana ${infoCiclo.semanaActual.numero}`,
    gastado: filas.reduce((s, f) => s + f.gastado, 0),
    presupuestado: filas.reduce((s, f) => s + f.presupuesto, 0),
    html: `
      <div class="seccion">
        <h3 class="seccion__titulo">Presupuestado vs. gastado</h3>
      </div>
      ${filas.map((f) => barraPresupuesto(f.id, f.nombre, f.presupuesto, f.gastado)).join('')}
    `,
  };
}

async function datosVistaMes(infoCiclo) {
  const [{ filas, hayCicloAnterior }, config, transaccionesDelMes] = await Promise.all([
    calcularResumenMensual(infoCiclo),
    obtenerConfiguracion(),
    listarTransacciones({ desde: infoCiclo.ciclo.fechaInicio, hasta: hoyISO() }),
  ]);

  const consejo = generarConsejo(filas);
  const hormiga = calcularGastosHormiga(transaccionesDelMes, config.umbralHormiga);
  const revisionPendiente = config.ultimaRevisionSuscripcionesCicloId !== infoCiclo.ciclo.id;

  return {
    etiqueta: 'Gastado este mes',
    gastado: filas.reduce((s, f) => s + f.real, 0),
    presupuestado: filas.reduce((s, f) => s + f.presupuestado, 0),
    html: `
      <div class="tarjeta-negra">
        <p class="eyebrow">Tu consejo de este mes</p>
        <p style="margin-top: 6px; font-size: 15px;">${consejo}</p>
      </div>

      <div class="seccion">
        <h3 class="seccion__titulo">Presupuestado vs. real</h3>
        <span class="texto-tenue" style="font-size: 13px;">mayor sobregasto primero</span>
      </div>
      ${filas.map((f) => barraPresupuesto(f.id, f.nombre, f.presupuestado, f.real)).join('')}

      ${hayCicloAnterior ? bloqueComparacionMesAnterior(filas) : ''}

      ${bloqueGastosHormiga(hormiga, config.umbralHormiga)}

      <div class="pila" style="margin-top: 24px;">
        <a href="#/historial" class="btn btn-secundario btn-bloque">Ver historial completo</a>
        <a href="#/suscripciones" class="btn ${revisionPendiente ? 'btn-principal' : 'btn-secundario'} btn-bloque">
          Revisar mis suscripciones${revisionPendiente ? ' · pendiente' : ''}
        </a>
      </div>
    `,
  };
}

function barraPresupuesto(id, nombre, presupuestado, real) {
  const pct = presupuestado > 0 ? real / presupuestado : real > 0 ? 1 : 0;
  const clase = pct >= 0.9 ? 'es-rojo' : pct >= 0.75 ? 'es-amarillo' : 'es-identidad';
  const anchoRelleno = Math.min(100, pct * 100);

  return `
    <div class="tarjeta" style="--color-identidad: ${colorParaOrigen(id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${nombre}</span>
        <span style="font-size: 14px; font-variant-numeric: tabular-nums;">
          ${formatearMoneda(real)} <span class="texto-tenue">/ ${formatearMoneda(presupuestado)}</span>
        </span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${clase}" style="width: ${anchoRelleno}%;"></div>
      </div>
    </div>
  `;
}

function bloqueComparacionMesAnterior(filas) {
  const conAnterior = filas.filter((f) => f.anterior !== null);
  if (conAnterior.length === 0) return '';

  return `
    <div class="seccion"><h3 class="seccion__titulo">Comparado con el mes anterior</h3></div>
    <div class="dumbbell-leyenda">
      <span><span class="punto punto--anterior"></span>Mes anterior</span>
      <span><span class="punto punto--actual"></span>Este mes</span>
    </div>
    ${conAnterior.map(filaDumbbell).join('')}
  `;
}

function filaDumbbell(fila) {
  const maximo = Math.max(fila.anterior, fila.real, 1) * 1.15;
  const posAnterior = (fila.anterior / maximo) * 100;
  const posActual = (fila.real / maximo) * 100;
  const izquierda = Math.min(posAnterior, posActual);
  const ancho = Math.abs(posActual - posAnterior);
  const gastoMayor = fila.real > fila.anterior;
  const colorLinea = gastoMayor ? 'var(--color-rojo)' : 'var(--color-verde)';
  const signoDelta = fila.delta > 0 ? '+' : fila.delta < 0 ? '−' : '';

  return `
    <div class="tarjeta" style="--color-identidad: ${colorParaOrigen(fila.id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${fila.nombre}</span>
        <span class="badge ${gastoMayor ? 'badge-rojo' : 'badge-verde'} badge-sin-punto">
          ${signoDelta}${formatearMoneda(Math.abs(fila.delta))}
        </span>
      </div>
      <div class="dumbbell-track">
        <div class="dumbbell-linea" style="left:${izquierda}%; width:${ancho}%; background:${colorLinea};"></div>
        <div class="dumbbell-punto dumbbell-punto--anterior" style="left:${posAnterior}%;"></div>
        <div class="dumbbell-punto dumbbell-punto--actual" style="left:${posActual}%;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top: 6px; font-size: 12px;" class="texto-tenue">
        <span>${formatearMoneda(fila.anterior)}</span>
        <span>${formatearMoneda(fila.real)}</span>
      </div>
    </div>
  `;
}

function bloqueGastosHormiga(hormiga, umbral) {
  if (hormiga.cantidad === 0) return '';
  return `
    <div class="seccion"><h3 class="seccion__titulo">Gastos hormiga</h3></div>
    <div class="alerta alerta-amarilla">
      <p class="alerta__titulo">Menores a ${formatearMoneda(umbral)}</p>
      <p>
        Llevas ${hormiga.cantidad} gasto${hormiga.cantidad === 1 ? '' : 's'} pequeño${hormiga.cantidad === 1 ? '' : 's'} este mes
        = ${formatearMoneda(hormiga.totalMes)}. Al año, eso son ${formatearMoneda(hormiga.proyeccionAnual)}.
      </p>
    </div>
  `;
}
