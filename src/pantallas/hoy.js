// Pantalla principal: "Hoy". Arriba, el panel negro con lo gastado en el
// período (la cifra grande). Abajo, en el cuerpo blanco: avisos, alertas,
// los últimos movimientos, el semáforo semanal de cada categoría variable y
// de Gustos, y los totales simples de lo demás (fijas, Imprevistos, Reserva,
// Ahorro).
import { calcularResumenOrigenes } from '../logica/resumenPeriodo.js';
import { obtenerConfiguracion } from '../datos/configuracion.js';
import { listarTransacciones } from '../datos/transacciones.js';
import { obtenerEstadoCompleto, obtenerSobrantesPendientes, resolverSobrante } from '../logica/motorPresupuesto.js';
import { abrirChecklistCobro } from '../componentes/checklistCobro.js';
import { abrirRegistroRapido } from '../componentes/registro.js';
import { barraHero, circulo, cifraHero } from '../componentes/cabecera.js';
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

  const gastadoPorId = new Map(
    [...resumen.categorias, ...resumen.bolsillos].map((o) => [o.id, o.gastado])
  );
  const nombrePorId = new Map(
    [...resumen.categorias, ...resumen.bolsillos].map((o) => [o.id, o.nombre])
  );

  const totalGastado = resumen.categorias.reduce((s, c) => s + c.gastado, 0) + resumen.bolsillos.reduce((s, b) => s + b.gastado, 0);
  const sobrantesPendientes = estadoCompleto.enModoSeguimiento ? [] : await obtenerSobrantesPendientes();
  const alertasActivas = estadoCompleto.conSemaforo.filter((e) => e.estado !== 'verde');
  const ahorro = resumen.bolsillos.find((b) => b.id === 'ahorro');
  const ultimos = transacciones.slice(0, 3);

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({
          titulo: 'Mis Finanzas',
          derecha: circulo({ icono: 'historial', etiqueta: 'Historial de gastos', href: '#/historial' }),
        })}

        <p class="hero__pildora">${ICONOS.abajo.replace('<svg', '<svg width="12" height="12"')}${fechaDeHoy()}</p>
        <p class="hero__etiqueta">Gastado este período</p>
        ${cifraHero(totalGastado)}
        <p class="hero__sub">de ${formatearMoneda(config.ingresoMensual)} de ingreso mensual</p>

        <div class="hero__acciones">
          <a class="btn-relieve" href="#/historial">${ICONOS.subir}<span class="separador"></span>${ICONOS.bajar}</a>
          <button class="btn-relieve btn-relieve--circulo" id="btn-hero-registrar" aria-label="Registrar gasto">${ICONOS.mas}</button>
        </div>

        <div class="hero__cuadros">
          ${cuadroCiclo(estadoCompleto)}
          <a class="cuadro" href="#/metas">
            <p class="cuadro__etiqueta">Ahorro acumulado</p>
            <p class="cuadro__valor">${formatearMoneda(ahorro?.saldoAcumulado || 0)}</p>
          </a>
        </div>

        <a class="hero__enlace" href="#/resumen">Ver resumen del mes</a>
      </header>

      <div class="cuerpo">
        ${estadoCompleto.enModoSeguimiento ? bloqueModoSeguimiento() : ''}
        ${!estadoCompleto.enModoSeguimiento && esUltimaSemana(estadoCompleto.infoCiclo) ? bloqueProximoCobro() : ''}

        ${alertasActivas.length > 0 ? `<div class="seccion"><h3 class="seccion__titulo">Alertas</h3></div>${alertasActivas.map(bloqueAlerta).join('')}` : ''}

        ${sobrantesPendientes.map(bloqueSobrante).join('')}

        <div class="seccion">
          <h3 class="seccion__titulo">Movimientos</h3>
          <a class="seccion__enlace" href="#/historial">Ver todo</a>
        </div>
        ${
          ultimos.length > 0
            ? ultimos.map((t, i) => filaMovimiento(t, nombrePorId.get(t.origenId), { destacada: i === 0 })).join('')
            : '<div class="tarjeta texto-tenue">Todavía no registras gastos. Toca el botón + para empezar.</div>'
        }

        <div class="seccion"><h3 class="seccion__titulo">Esenciales</h3></div>
        ${
          estadoCompleto.enModoSeguimiento
            ? resumen.categorias.map(filaSimple).join('')
            : [
                ...estadoCompleto.conSemaforo
                  .filter((e) => e.tipo === 'categoria')
                  .map((e) => filaConSemaforo(e, gastadoPorId.get(e.id))),
                ...estadoCompleto.sinSemaforo.categoriasFijas.map((c) => filaFija(c, gastadoPorId.get(c.id) || 0)),
              ].join('')
        }

        <div class="seccion"><h3 class="seccion__titulo">Otros bolsillos</h3></div>
        ${
          estadoCompleto.enModoSeguimiento
            ? resumen.bolsillos.filter((b) => b.id !== 'ahorro').map(filaSimple).join('')
            : [
                estadoCompleto.conSemaforo.filter((e) => e.tipo === 'bolsillo').map((e) => filaConSemaforo(e, gastadoPorId.get(e.id))),
                estadoCompleto.sinSemaforo.otrosBolsillos.map((b) => filaSimple({ ...b, gastado: gastadoPorId.get(b.id) || 0 })),
              ].flat().join('')
        }

        <div class="seccion"><h3 class="seccion__titulo">Ahorro</h3></div>
        ${bloqueAhorro(ahorro)}
      </div>
    </div>
  `;

  wireEventos(contenedor, sobrantesPendientes);
}

/** Ej: "sábado, 27 de diciembre" */
function fechaDeHoy() {
  return new Date().toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
}

function cuadroCiclo(estadoCompleto) {
  if (estadoCompleto.enModoSeguimiento) {
    return `
      <div class="cuadro">
        <p class="cuadro__etiqueta">Ciclo</p>
        <p class="cuadro__valor">Sin cobro aún</p>
      </div>
    `;
  }
  const { semanaActual, semanas } = estadoCompleto.infoCiclo;
  return `
    <div class="cuadro">
      <p class="cuadro__etiqueta">Semana del ciclo</p>
      <p class="cuadro__valor">${semanaActual.numero} de ${semanas.length}</p>
    </div>
  `;
}

function esUltimaSemana(infoCiclo) {
  return infoCiclo.semanaActual.numero === infoCiclo.semanas.length;
}

function bloqueModoSeguimiento() {
  return `
    <div class="tarjeta-negra" style="margin-bottom: 10px;">
      <p class="eyebrow">Modo seguimiento</p>
      <p style="margin-top: 6px; font-size: 15px;">
        Todavía no confirmas tu día de cobro. Sigue registrando tus gastos con normalidad:
        cuando te paguen, toca el botón de abajo y ahí arranca tu presupuesto semanal completo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `;
}

function bloqueProximoCobro() {
  return `
    <div class="tarjeta-negra" style="margin-bottom: 10px;">
      <p class="eyebrow">¿Ya cobraste?</p>
      <p style="margin-top: 6px; font-size: 15px;">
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
const CLASE_BADGE = { amarillo: 'badge-amarillo', rojo: 'badge-rojo', pasado: 'badge-rojo', verde: 'badge-verde' };
const CLASE_BARRA = { amarillo: 'es-amarillo', rojo: 'es-rojo', pasado: 'es-rojo', verde: '' };

function filaConSemaforo(estado, gastadoTotalCiclo) {
  const porcentaje = estado.presupuesto > 0 ? Math.min(100, (estado.gastado / estado.presupuesto) * 100) : 100;
  const etiquetaPeriodo = estado.periodo === 'semana' ? 'esta semana' : 'este mes';
  const color = colorParaOrigen(estado.id);
  // El color de identidad solo manda cuando vas bien (verde); si hay alerta,
  // manda el color de alerta — eso es información de seguridad, no de marca.
  const claseBarra = estado.estado === 'verde' ? 'es-identidad' : CLASE_BARRA[estado.estado];
  return `
    <div class="tarjeta" style="--color-identidad: ${color};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${estado.nombre}</span>
        <span class="badge ${CLASE_BADGE[estado.estado]}">${NOMBRE_ESTADO[estado.estado]}</span>
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${formatearMoneda(estado.gastado)}</span>
        <span class="texto-tenue">de ${formatearMoneda(estado.presupuesto)} ${etiquetaPeriodo}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${claseBarra}" style="width: ${porcentaje}%;"></div>
      </div>
      ${gastadoTotalCiclo !== undefined ? `<p class="tarjeta__nota">En total este mes: ${formatearMoneda(gastadoTotalCiclo)}</p>` : ''}
    </div>
  `;
}

function filaFija(categoria, gastado) {
  const pagado = gastado > 0;
  const color = colorParaOrigen(categoria.id);
  return `
    <div class="tarjeta" style="--color-identidad: ${color};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${categoria.nombre}</span>
        <span class="badge ${pagado ? 'badge-verde' : 'badge-gris'}">${pagado ? 'Pagado' : 'Pendiente'}</span>
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${formatearMoneda(categoria.monto)}</span>
        <span class="texto-tenue">fijo al mes</span>
      </div>
      ${pagado ? '' : `<p class="tarjeta__nota">Regístralo con el botón + cuando lo pagues.</p>`}
    </div>
  `;
}

function filaSimple(origen) {
  const porcentaje = origen.monto > 0 ? Math.min(100, (origen.gastado / origen.monto) * 100) : 0;
  const etiquetaTipo = origen.tipoGasto === 'fija' ? 'Fija' : origen.tipoGasto === 'variable' ? 'Variable' : '';
  const color = colorParaOrigen(origen.id);
  return `
    <div class="tarjeta" style="--color-identidad: ${color};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${origen.nombre}</span>
        ${etiquetaTipo ? `<span class="badge badge-gris badge-sin-punto">${etiquetaTipo}</span>` : ''}
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${formatearMoneda(origen.gastado)}</span>
        <span class="texto-tenue">de ${formatearMoneda(origen.monto)}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno es-identidad" style="width: ${porcentaje}%;"></div>
      </div>
      ${origen.acumula ? `<p class="tarjeta__nota">Colchón acumulado: ${formatearMoneda(origen.saldoAcumulado)}</p>` : ''}
    </div>
  `;
}

function bloqueAhorro(ahorro) {
  return `
    <div class="tarjeta-negra">
      <div class="tarjeta__cabecera">
        <span style="font-size: 15px;">Ahorro protegido</span>
        <span class="texto-tenue" style="font-size: 14px;">${formatearMoneda(ahorro.monto)} / mes</span>
      </div>
      <p class="cifra-grande" style="margin-top: 10px;">${formatearMoneda(ahorro.saldoAcumulado || 0)}</p>
      <p class="tarjeta__nota texto-tenue">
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
