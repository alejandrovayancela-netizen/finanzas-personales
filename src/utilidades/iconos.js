// Íconos de línea (SVG) usados en toda la app. Van como texto para poder
// meterlos directo en el HTML, y heredan el color del texto (currentColor).
const trazo = (contenido) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${contenido}</svg>`;

export const ICONOS = {
  inicio: trazo('<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>'),
  categorias: trazo('<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'),
  metas: trazo('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  resumen: trazo('<path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V7"/><path d="M17 16v-7"/>'),
  ajustes: trazo('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>'),
  mas: trazo('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  historial: trazo('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/>'),
  flechas: trazo('<path d="M8 19V5"/><path d="m4.5 8.5 3.5-3.5 3.5 3.5"/><path d="M16 5v14"/><path d="m12.5 15.5 3.5 3.5 3.5-3.5"/>'),
  atras: trazo('<path d="M15 5l-7 7 7 7"/>'),
  cerrar: trazo('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>'),
  editar: trazo('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  subir: trazo('<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>'),
  bajar: trazo('<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>'),
  abajo: trazo('<path d="m6 9 6 6 6-6"/>'),
  billetera: trazo('<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor"/>'),
  repetir: trazo('<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>'),
};

// Íconos extra del diseño "Ámbar"
Object.assign(ICONOS, {
  calendario: trazo('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16"/><path d="M9 3v4"/><path d="M15 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>'),
  derecha: trazo('<path d="m9 5 7 7-7 7"/>'),
  usuario: trazo('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'),
  ahorro: trazo('<path d="M5 11a7 6 0 0 1 13-2h1.5v3.5L18 14a7 6 0 0 1-3 2.6V19h-3v-1.5h-2V19H7v-2.8A6 6 0 0 1 5 11z"/><circle cx="15" cy="10.5" r=".8" fill="currentColor"/>'),
});
