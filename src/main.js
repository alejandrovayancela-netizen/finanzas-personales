// Punto de entrada de la app. Arma el "esqueleto" en pantalla (la vista,
// y la barra inferior: navegación flotante + botón redondo "+") y arranca el router.
import './estilos/variables.css';
import './estilos/base.css';
import './estilos/componentes.css';

import { sembrarDatosInicialesSiHaceFalta } from './datos/semilla.js';
import { iniciarRouter } from './router.js';
import { abrirRegistroRapido } from './componentes/registro.js';
import { bloquearZoom } from './utilidades/bloquearZoom.js';
import { ICONOS } from './utilidades/iconos.js';

async function iniciar() {
  bloquearZoom();
  await sembrarDatosInicialesSiHaceFalta();

  const app = document.getElementById('app');
  app.innerHTML = `
    <main id="vista"></main>
    <div class="barra-inferior">
      <nav id="nav-inferior" class="nav-inferior"></nav>
      <button id="fab-registro" class="fab-registro" aria-label="Registrar gasto">${ICONOS.mas}</button>
    </div>
  `;

  document.getElementById('fab-registro').addEventListener('click', abrirRegistroRapido);

  iniciarRouter(document.getElementById('vista'));
}

iniciar();
