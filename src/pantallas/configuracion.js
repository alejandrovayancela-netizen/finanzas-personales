// Pantalla de Ajustes: ingreso mensual, día de cobro esperado, el reparto
// del "págate primero" (Ahorro / Imprevistos / Gustos / Reserva) y el
// umbral de gasto hormiga.
import { obtenerConfiguracion, guardarConfiguracion } from '../datos/configuracion.js';
import { listarBolsillos, editarMontoBolsillo } from '../datos/bolsillos.js';
import { totalEsencialesMensual } from '../datos/categorias.js';
import { estaEnModoSeguimiento } from '../datos/ciclos.js';
import { abrirChecklistCobro } from '../componentes/checklistCobro.js';
import { descargarRespaldoJSON, descargarHistorialCSV, restaurarRespaldo } from '../datos/respaldo.js';
import { reiniciarTodo } from '../datos/semilla.js';
import { mostrarConfirmacion } from '../componentes/confirmacion.js';
import { mostrarAviso } from '../componentes/aviso.js';
import { formatearMoneda } from '../utilidades/dinero.js';
import { refrescar } from '../router.js';
import { barraHero, panelPrincipal } from '../componentes/cabecera.js';

export async function renderConfiguracion(contenedor) {
  const [config, bolsillos, esenciales, enModoSeguimiento] = await Promise.all([
    obtenerConfiguracion(),
    listarBolsillos(),
    totalEsencialesMensual(),
    estaEnModoSeguimiento(),
  ]);

  const totalRepartido =
    esenciales + bolsillos.reduce((suma, b) => suma + b.monto, 0);
  const sinAsignar = config.ingresoMensual - totalRepartido;

  contenedor.innerHTML = `
    <div class="pantalla">
      <header class="hero">
        ${barraHero({ titulo: 'Ajustes' })}
        ${panelPrincipal({
          icono: 'billetera',
          etiqueta: 'Ingreso mensual',
          monto: config.ingresoMensual,
          secundario: { icono: 'calendario', etiqueta: 'Día de cobro', valor: `Alrededor del ${config.diaCobroEsperado}` },
        })}
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">Repartido</p>
            <p class="cuadro__valor">${formatearMoneda(totalRepartido)}</p>
          </div>
          <div class="cuadro" style="${sinAsignar < 0 ? 'border-color: var(--color-rojo);' : ''}">
            <p class="cuadro__etiqueta">${sinAsignar < 0 ? 'Te pasaste por' : 'Sin asignar'}</p>
            <p class="cuadro__valor">${formatearMoneda(Math.abs(sinAsignar))}</p>
          </div>
        </div>
      </header>

      <div class="cuerpo">
        <form id="form-ajustes">
          <div class="seccion"><h3 class="seccion__titulo">Ingreso y cobro</h3></div>
          <div class="campo">
            <label>Ingreso mensual</label>
            <input type="number" id="campo-ingreso" min="0" step="0.01" value="${config.ingresoMensual}" />
          </div>
          <div class="campo">
            <label>Día de cobro esperado (1-31)</label>
            <input type="number" id="campo-dia-cobro" min="1" max="31" value="${config.diaCobroEsperado}" />
          </div>

          <div class="seccion"><h3 class="seccion__titulo">Reparto: págate primero</h3></div>
          <div class="tarjeta" style="margin-bottom: 16px;">
            <div class="tarjeta__cabecera">
              <span>Esenciales <span class="texto-tenue">(tus categorías)</span></span>
              <span style="font-variant-numeric: tabular-nums;">${formatearMoneda(esenciales)}</span>
            </div>
          </div>

          ${bolsillos
            .map(
              (b) => `
                <div class="campo">
                  <label>${b.nombre}</label>
                  <input type="number" min="0" step="0.01" data-bolsillo="${b.id}" value="${b.monto}" />
                </div>
              `
            )
            .join('')}

          <div class="${sinAsignar < 0 ? 'alerta alerta-roja' : 'tarjeta'}">
            <div class="tarjeta__cabecera">
              <span>${sinAsignar < 0 ? 'Te pasaste del ingreso por' : 'Sin asignar'}</span>
              <span style="font-variant-numeric: tabular-nums;">${formatearMoneda(Math.abs(sinAsignar))}</span>
            </div>
          </div>

          <div class="seccion"><h3 class="seccion__titulo">Gastos hormiga</h3></div>
          <div class="campo">
            <label>Considerar "gasto hormiga" si es menor a</label>
            <input type="number" id="campo-umbral-hormiga" min="0" step="0.01" value="${config.umbralHormiga}" />
          </div>

          <button type="submit" class="btn btn-principal btn-grande btn-bloque" style="margin-top: 8px;">
            Guardar cambios
          </button>
        </form>

        ${
          !enModoSeguimiento
            ? `
              <div class="seccion"><h3 class="seccion__titulo">Ciclo de pago</h3></div>
              <button class="btn btn-secundario btn-bloque" id="btn-confirmar-nuevo-cobro" style="white-space: normal; height: auto; min-height: 48px; padding: 12px 20px;">
                ¿Te pagaron antes de lo esperado? Confirmar nuevo cobro
              </button>
            `
            : ''
        }

        <div class="seccion"><h3 class="seccion__titulo">Respaldo de tus datos</h3></div>
        <p class="texto-tenue" style="font-size: 13px; margin: 0 4px 12px;">
          Todo vive solo en este dispositivo. Descarga un respaldo de vez en cuando, sobre todo
          antes de cambiar de celular o borrar el navegador.
        </p>
        <div class="pila">
          <button class="btn btn-secundario btn-bloque" id="btn-descargar-respaldo">Descargar respaldo completo (JSON)</button>
          <button class="btn btn-secundario btn-bloque" id="btn-restaurar-respaldo">Restaurar desde un respaldo</button>
          <input type="file" id="input-restaurar" accept="application/json" class="oculto" />
          <button class="btn btn-secundario btn-bloque" id="btn-exportar-csv">Exportar historial a Excel (CSV)</button>
        </div>

        <div class="seccion"><h3 class="seccion__titulo">Zona de peligro</h3></div>
        <p class="texto-tenue" style="font-size: 13px; margin: 0 4px 12px;">
          ¿Estuviste probando la app y quieres borrar todo para empezar de cero? Esto borra
          gastos, ciclos y metas, y deja las categorías como al instalar la app.
        </p>
        <button class="btn btn-peligro btn-bloque" id="btn-reiniciar-todo">Borrar todos mis datos y empezar de cero</button>
      </div>
    </div>
  `;

  const btnNuevoCobro = contenedor.querySelector('#btn-confirmar-nuevo-cobro');
  if (btnNuevoCobro) {
    btnNuevoCobro.addEventListener('click', () => abrirChecklistCobro());
  }

  contenedor.querySelector('#btn-descargar-respaldo').addEventListener('click', () => descargarRespaldoJSON());
  contenedor.querySelector('#btn-exportar-csv').addEventListener('click', () => descargarHistorialCSV());

  contenedor.querySelector('#btn-reiniciar-todo').addEventListener('click', async () => {
    const primeraConfirmacion = await mostrarConfirmacion({
      titulo: 'Vas a borrar TODO',
      mensaje: 'Se borran todos tus gastos, ciclos, metas y bolsillos acumulados. Las categorías vuelven a los valores de ejemplo. Esto no se puede deshacer.',
      claseAlerta: 'alerta-roja',
      textoConfirmar: 'Sí, quiero borrar todo',
      textoCancelar: 'Cancelar',
    });
    if (!primeraConfirmacion) return;

    const segundaConfirmacion = await mostrarConfirmacion({
      titulo: '¿Estás totalmente seguro?',
      mensaje: 'Última confirmación: no hay forma de recuperar estos datos después, salvo que tengas un respaldo descargado.',
      claseAlerta: 'alerta-roja',
      textoConfirmar: 'Borrar todo definitivamente',
      textoCancelar: 'Mejor no',
    });
    if (!segundaConfirmacion) return;

    await reiniciarTodo();
    window.location.hash = '';
    window.location.reload();
  });

  const inputRestaurar = contenedor.querySelector('#input-restaurar');
  contenedor.querySelector('#btn-restaurar-respaldo').addEventListener('click', () => inputRestaurar.click());
  inputRestaurar.addEventListener('change', async () => {
    const archivo = inputRestaurar.files[0];
    if (!archivo) return;

    const confirmado = await mostrarConfirmacion({
      titulo: 'Vas a reemplazar todos tus datos',
      mensaje: `Se borrará todo lo que tienes ahora en la app y se reemplazará por lo que hay en "${archivo.name}". Esto no se puede deshacer.`,
      claseAlerta: 'alerta-roja',
      textoConfirmar: 'Sí, restaurar este respaldo',
      textoCancelar: 'Cancelar',
    });
    inputRestaurar.value = '';
    if (!confirmado) return;

    try {
      const texto = await archivo.text();
      await restaurarRespaldo(JSON.parse(texto));
      alert('Respaldo restaurado. La app se va a recargar.');
      window.location.hash = '';
      window.location.reload();
    } catch (error) {
      alert(`No se pudo restaurar el respaldo: ${error.message}`);
    }
  });

  contenedor.querySelector('#form-ajustes').addEventListener('submit', async (evento) => {
    evento.preventDefault();

    await guardarConfiguracion({
      ingresoMensual: parseFloat(contenedor.querySelector('#campo-ingreso').value) || 0,
      diaCobroEsperado: parseInt(contenedor.querySelector('#campo-dia-cobro').value, 10) || 1,
      umbralHormiga: parseFloat(contenedor.querySelector('#campo-umbral-hormiga').value) || 0,
    });

    const camposBolsillo = contenedor.querySelectorAll('[data-bolsillo]');
    for (const campo of camposBolsillo) {
      await editarMontoBolsillo(campo.dataset.bolsillo, parseFloat(campo.value) || 0);
    }

    await refrescar();
    mostrarAviso('Cambios guardados');
  });
}
