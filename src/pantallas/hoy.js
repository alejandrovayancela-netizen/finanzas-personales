// Pantalla principal: "Hoy". Arriba, la tarjeta de vidrio con lo gastado en
// el período y la tarjeta lateral con tus categorías activas. Abajo: avisos,
// alertas, el carrusel "Esta semana" (semáforo de cada categoría variable y
// de Gustos), los últimos movimientos, los fijos del mes, los bolsillos y
// el ahorro.
import { calcularResumenOrigenes } from '../logica/resumenPeriodo.js';
import { obtenerConfiguracion } from '../datos/configuracion.js';
import { listarTransacciones } from '../datos/transacciones.js';
import { obtenerEstadoCompleto, obtenerSobrantesPendientes, resolverSobrante } from '../logica/motorPresupuesto.js';
import { abrirChecklistCobro } from '../componentes/checklistCobro.js';
import { abrirRegistroRapido } from '../componentes/registro.js';
import { barraHero, circulo, panelPrincipal } from '../componentes/cabecera.js';
import { filaMovimiento } from '../componentes/movimiento.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { colorParaOrigen } from '../utilidades/colorOrigen.js';
import { ICONOS } from '../utilidades/iconos.js';

let contenedorActual = null;

export async function renderHoy(contenedor) {
  contenedorActual = contenedor;
  const [resumen, config, estadoCompleto, transacciones] = await Promise.all([
    calcularResumenOrigenes(),
    obtenerConfiguracion(),
    obtenerEstadoCompleto(),
    listarTransacciones(),
  ]);

  const todos = [...resumen.categorias, ...resumen.bolsillos];
  const gastadoPorId = new Map(todos.map((o) => [o.id, o.gastado]));
  const nombrePorId = new Map(todos.map((o) => [o.id, o.nombre]));

  const totalGastado = todos.reduce((s, o) => s + o.gastado, 0);
  const sobrantesPendientes = estadoCompleto.enModoSeguimiento ? [] : await obtenerSobrantesPendientes();
  const alertasActivas = estadoCompleto.conSemaforo.filter((e) => e.estado !== 'verde');
  const ahorro = resumen.bolsillos.find((b) => b.id === 'ahorro');
  const ultimos = transacciones.slice(0, 5);
  const seguimiento = estadoCompleto.enModoSeguimiento;

  // Carrusel "Esta semana": con semáforo si ya hay ciclo; si no, las variables simples.
  const tarjetasSemana = seguimiento
    ? resumen.categorias.filter((c) => c.tipoGasto === 'variable').map(tarjetaSimple)
    : estadoCompleto.conSemaforo.map(tarjetaSemaforo);

  const fijas = seguimiento
    ? resumen.categorias.filter((c) => c.tipoGasto === 'fija')
    : estadoCompleto.sinSemaforo.categoriasFijas;

  const otrosBolsillos = seguimiento
    ? resumen.bolsillos.filter((b) => b.id !== 'ahorro')
    : estadoCompleto.sinSemaforo.otrosBolsillos.filter((b) => b.id !== "ahorro").map((b) => ({ ...b, gastado: gastadoPorId.get(b.id) || 0 }));

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({
          titulo: 'Hoy',
          derecha: circulo({ icono: 'historial', etiqueta: 'Historial de gastos', href: '#/historial' }),
        })}

        <div class="hero__grid">
          ${panelPrincipal({
            etiqueta: 'Gastado este período',
            monto: totalGastado,
            secundario: { icono: 'billetera', etiqueta: 'Ingreso del mes', valor: formatearMoneda(config.ingresoMensual) },
          })}
          <a class="cuadro" href="#/categorias">
            ${racimo(todos.filter((o) => o.id !== 'ahorro'))}
            <p class="cuadro__grande">${todos.length}<small>activas</small></p>
          </a>
        </div>

        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-hero-registrar">${ICONOS.mas}Registrar gasto</button>
        </div>
      </header>

      <div class="cuerpo">
        ${seguimiento ? bloqueModoSeguimiento() : ''}
        ${!seguimiento && esUltimaSemana(estadoCompleto.infoCiclo) ? bloqueProximoCobro() : ''}

        ${alertasActivas.length > 0 ? `<div class="seccion"><h3 class="seccion__titulo">Alertas</h3></div>${alertasActivas.map(bloqueAlerta).join('')}` : ''}

        ${sobrantesPendientes.map(bloqueSobrante).join('')}

        <div class="seccion">
          <h3 class="seccion__titulo">Esta semana</h3>
          ${seguimiento ? '' : `<span class="seccion__enlace">Semana ${estadoCompleto.infoCiclo.semanaActual.numero} de ${estadoCompleto.infoCiclo.semanas.length}</span>`}
        </div>
        <div class="carrusel">${tarjetasSemana.join('')}</div>

        <div class="seccion">
          <a class="seccion__titulo" href="#/historial">Movimientos ${ICONOS.derecha}</a>
          <a class="seccion__enlace" href="#/historial">Ver todo</a>
        </div>
        ${
          ultimos.length > 0
            ? `<div class="lista">${ultimos.map((t) => filaMovimiento(t, nombrePorId.get(t.origenId))).join('')}</div>`
            : '<div class="tarjeta texto-tenue">Todavía no registras gastos. Toca el botón + para empezar.</div>'
        }

        ${
          fijas.length > 0
            ? `<div class="seccion"><h3 class="seccion__titulo">Fijos del mes</h3></div>
               <div class="lista">${fijas.map((c) => filaFija(c, gastadoPorId.get(c.id) || 0)).join('')}</div>`
            : ''
        }

        <div class="seccion"><h3 class="seccion__titulo">Bolsillos</h3></div>
        <div class="lista">${otrosBolsillos.map(filaBolsillo).join('')}</div>

        <div class="seccion"><h3 class="seccion__titulo">Ahorro</h3></div>
        ${bloqueAhorro(ahorro)}
      </div>
    </div>
  `;

  wireEventos(contenedor, sobrantesPendientes);
}

/** Círculos de colores amontonados (uno por categoría), como el racimo de logos. */
const POSICIONES_RACIMO = [
  [22, 0], [56, 4], [0, 28], [34, 32], [66, 40], [8, 58], [44, 62],
];
function racimo(origenes) {
  return `
    <div class="racimo" aria-hidden="true">
      ${origenes
        .slice(0, POSICIONES_RACIMO.length)
        .map((o, i) => {
          const [x, y] = POSICIONES_RACIMO[i];
          return `<span class="avatar" style="left:${x}%; top:${y}px; --color-identidad:${colorParaOrigen(o.id)};">${o.nombre.trim().charAt(0).toUpperCase()}</span>`;
        })
        .join('')}
    </div>
  `;
}

function esUltimaSemana(infoCiclo) {
  return infoCiclo.semanaActual.numero === infoCiclo.semanas.length;
}

function bloqueModoSeguimiento() {
  return `
    <div class="tarjeta-destacada" style="margin-top: 8px;">
      <p class="estado">Modo seguimiento</p>
      <p style="margin-top: 8px; font-size: 15px; color: var(--color-texto-suave);">
        Todavía no confirmas tu día de cobro. Sigue registrando tus gastos con normalidad:
        cuando te paguen, toca el botón de abajo y ahí arranca tu presupuesto semanal completo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `;
}

function bloqueProximoCobro() {
  return `
    <div class="tarjeta-destacada" style="margin-top: 8px;">
      <p class="estado">¿Ya cobraste?</p>
      <p style="margin-top: 8px; font-size: 15px; color: var(--color-texto-suave);">
        Estás en la última semana de tu ciclo. En cuanto te paguen, toca aquí para separar tu
        plata y arrancar el nuevo ciclo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `;
}

function bloqueAlerta(estado) {
  const clase = estado.estado === 'amarillo' ? 'alerta-amarilla' : 'alerta-roja';
  return `
    <div class="alerta ${clase}">
      <p class="alerta__titulo">${estado.nombre}</p>
      <p>${estado.mensaje}</p>
    </div>
  `;
}

function bloqueSobrante(sobrante) {
  return `
    <div class="alerta alerta-info">
      <p class="alerta__titulo">Te sobró en ${sobrante.nombre} (semana ${sobrante.semanaNumero})</p>
      <p>Te quedaron ${formatearMoneda(sobrante.sobrante)} sin gastar. ¿Qué quieres hacer con eso?</p>
      <div style="display:flex; gap:8px; margin-top: 12px; flex-wrap: wrap;">
        <button class="btn btn-principal btn-chico" data-sobrante-ahorro="${sobrante.origenId}__${sobrante.semanaNumero}">Pasar a Ahorro</button>
        <button class="btn btn-fantasma btn-chico" data-sobrante-semana="${sobrante.origenId}__${sobrante.semanaNumero}">Usar la próxima semana</button>
      </div>
    </div>
  `;
}

const NOMBRE_ESTADO = { amarillo: 'Atención', rojo: 'Cuidado', pasado: 'Excedido', verde: 'Vas bien' };
const CLASE_ESTADO = { amarillo: 'estado-amarillo', rojo: 'estado-rojo', pasado: 'estado-rojo', verde: 'estado-verde' };
const CLASE_BARRA = { amarillo: 'es-amarillo', rojo: 'es-rojo', pasado: 'es-rojo', verde: 'es-identidad' };

function inicial(nombre) {
  return nombre.trim().charAt(0).toUpperCase();
}

function tarjetaSemaforo(estado) {
  const porcentaje = estado.presupuesto > 0 ? Math.min(100, (estado.gastado / estado.presupuesto) * 100) : 100;
  const etiquetaPeriodo = estado.periodo === 'semana' ? 'esta semana' : 'este mes';
  return `
    <div class="tarjeta-carrusel" style="--color-identidad: ${colorParaOrigen(estado.id)};">
      <div class="tarjeta-carrusel__arriba">
        <span class="avatar">${inicial(estado.nombre)}</span>
        <span class="estado ${CLASE_ESTADO[estado.estado]}">${NOMBRE_ESTADO[estado.estado]}</span>
      </div>
      <div>
        <p class="tarjeta-carrusel__nombre">${estado.nombre}</p>
        <p class="tarjeta-carrusel__detalle">${formatearMoneda(estado.gastado)} de ${formatearMoneda(estado.presupuesto)} ${etiquetaPeriodo}</p>
        <div class="barra-progreso">
          <div class="barra-progreso__relleno ${CLASE_BARRA[estado.estado]}" style="width: ${porcentaje}%;"></div>
        </div>
      </div>
    </div>
  `;
}

function tarjetaSimple(origen) {
  const porcentaje = origen.monto > 0 ? Math.min(100, (origen.gastado / origen.monto) * 100) : 0;
  return `
    <div class="tarjeta-carrusel" style="--color-identidad: ${colorParaOrigen(origen.id)};">
      <div class="tarjeta-carrusel__arriba">
        <span class="avatar">${inicial(origen.nombre)}</span>
        <span class="estado" style="color: var(--color-texto-suave);">Variable</span>
      </div>
      <div>
        <p class="tarjeta-carrusel__nombre">${origen.nombre}</p>
        <p class="tarjeta-carrusel__detalle">${formatearMoneda(origen.gastado)} de ${formatearMoneda(origen.monto)} al mes</p>
        <div class="barra-progreso">
          <div class="barra-progreso__relleno es-identidad" style="width: ${porcentaje}%;"></div>
        </div>
      </div>
    </div>
  `;
}

function filaFija(categoria, gastado) {
  const pagado = gastado > 0;
  return `
    <div class="fila-lista movimiento" style="--color-identidad: ${colorParaOrigen(categoria.id)};">
      <span class="avatar">${inicial(categoria.nombre)}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${categoria.nombre}</p>
        <p class="movimiento__detalle" style="color: ${pagado ? 'var(--color-verde)' : 'var(--color-acento)'};">
          ${pagado ? 'Pagado este mes' : 'Pendiente de pago'}
        </p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${formatearMoneda(categoria.monto)}</p>
        <p class="movimiento__detalle">Mensual ${ICONOS.repetir}</p>
      </div>
    </div>
  `;
}

function filaBolsillo(bolsillo) {
  const detalle = bolsillo.acumula
    ? `Colchón: ${formatearMoneda(bolsillo.saldoAcumulado || 0)}`
    : 'No se acumula';
  return `
    <div class="fila-lista movimiento" style="--color-identidad: ${colorParaOrigen(bolsillo.id)};">
      <span class="avatar">${inicial(bolsillo.nombre)}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${bolsillo.nombre}</p>
        <p class="movimiento__detalle">${detalle}</p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${formatearMoneda(bolsillo.gastado || 0)}</p>
        <p class="movimiento__detalle">de ${formatearMoneda(bolsillo.monto)}</p>
      </div>
    </div>
  `;
}

function bloqueAhorro(ahorro) {
  return `
    <div class="tarjeta-destacada">
      <div class="tarjeta__cabecera">
        <span class="estado estado-verde">Protegido</span>
        <span class="texto-tenue" style="font-size: 14px;">${formatearMoneda(ahorro.monto)} / mes</span>
      </div>
      <p class="cifra-grande" style="margin-top: 14px;">${formatearMoneda(ahorro.saldoAcumulado || 0)}</p>
      <p class="tarjeta__nota">
        Este dinero no se gasta directo. Se separa el día de cobro y se guarda para tu fondo
        de emergencia y tus metas.
      </p>
    </div>
  `;
}

function wireEventos(contenedor, sobrantesPendientes) {
  contenedor.querySelector('#btn-hero-registrar').addEventListener('click', abrirRegistroRapido);

  const btnYaCobre = contenedor.querySelector('#btn-ya-cobre');
  if (btnYaCobre) {
    btnYaCobre.addEventListener('click', () => abrirChecklistCobro());
  }

  contenedor.querySelectorAll('[data-sobrante-ahorro]').forEach((boton) => {
    boton.addEventListener('click', async () => {
      const [origenId, semanaNumero] = boton.dataset.sobranteAhorro.split('__');
      const info = sobrantesPendientes.find((s) => s.origenId === origenId && String(s.semanaNumero) === semanaNumero);
      await resolverSobrante({ ...info, decision: 'ahorro' });
      await renderHoy(contenedorActual);
    });
  });

  contenedor.querySelectorAll('[data-sobrante-semana]').forEach((boton) => {
    boton.addEventListener('click', async () => {
      const [origenId, semanaNumero] = boton.dataset.sobranteSemana.split('__');
      const info = sobrantesPendientes.find((s) => s.origenId === origenId && String(s.semanaNumero) === semanaNumero);
      await resolverSobrante({ ...info, decision: 'siguienteSemana' });
      await renderHoy(contenedorActual);
    });
  });

  // Tocar un movimiento de la lista lleva al historial, donde se edita.
  contenedor.querySelectorAll('[data-editar-transaccion]').forEach((fila) => {
    fila.addEventListener('click', () => {
      window.location.hash = '#/historial';
    });
  });
}
