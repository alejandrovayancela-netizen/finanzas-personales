(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t)=>t.some(t=>e instanceof t),t,n;function r(){return t||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function i(){return n||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var a=new WeakMap,o=new WeakMap,s=new WeakMap;function c(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(m(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return s.set(t,e),t}function l(e){if(a.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});a.set(e,t)}var u={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return a.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return m(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function d(e){u=e(u)}function f(e){return i().includes(e)?function(...t){return e.apply(h(this),t),m(this.request)}:function(...t){return m(e.apply(h(this),t))}}function p(t){return typeof t==`function`?f(t):(t instanceof IDBTransaction&&l(t),e(t,r())?new Proxy(t,u):t)}function m(e){if(e instanceof IDBRequest)return c(e);if(o.has(e))return o.get(e);let t=p(e);return t!==e&&(o.set(e,t),s.set(t,e)),t}var h=e=>s.get(e);function ee(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=m(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(m(o.result),e.oldVersion,e.newVersion,m(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var te=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],ne=[`put`,`add`,`delete`,`clear`],re=new Map;function ie(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(re.get(t))return re.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=ne.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||te.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return re.set(t,a),a}d(e=>({...e,get:(t,n,r)=>ie(t,n)||e.get(t,n,r),has:(t,n)=>!!ie(t,n)||e.has(t,n)}));var ae=[`continue`,`continuePrimaryKey`,`advance`],oe={},g=new WeakMap,se=new WeakMap,ce={get(e,t){if(!ae.includes(t))return e[t];let n=oe[t];return n||=oe[t]=function(...e){g.set(this,se.get(this)[t](...e))},n}};async function*le(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,ce);for(se.set(n,t),s.set(n,h(t));t;)yield n,t=await(g.get(n)||t.continue()),g.delete(n)}function ue(t,n){return n===Symbol.asyncIterator&&e(t,[IDBIndex,IDBObjectStore,IDBCursor])||n===`iterate`&&e(t,[IDBIndex,IDBObjectStore])}d(e=>({...e,get(t,n,r){return ue(t,n)?le:e.get(t,n,r)},has(t,n){return ue(t,n)||e.has(t,n)}}));var de=`finanzas-personales`,fe=3,pe;function _(){return pe||=ee(de,fe,{upgrade(e){if(e.objectStoreNames.contains(`configuracion`)||e.createObjectStore(`configuracion`,{keyPath:`id`}),e.objectStoreNames.contains(`categorias`)||e.createObjectStore(`categorias`,{keyPath:`id`}),e.objectStoreNames.contains(`bolsillos`)||e.createObjectStore(`bolsillos`,{keyPath:`id`}),!e.objectStoreNames.contains(`transacciones`)){let t=e.createObjectStore(`transacciones`,{keyPath:`id`});t.createIndex(`porFecha`,`fecha`),t.createIndex(`porOrigen`,`origenId`)}e.objectStoreNames.contains(`ciclos`)||e.createObjectStore(`ciclos`,{keyPath:`id`}),e.objectStoreNames.contains(`cierresSemana`)||e.createObjectStore(`cierresSemana`,{keyPath:`id`}),e.objectStoreNames.contains(`metas`)||e.createObjectStore(`metas`,{keyPath:`id`})}}),pe}function v(){if(typeof crypto<`u`&&typeof crypto.randomUUID==`function`)return crypto.randomUUID();let e=new Uint8Array(16);if(typeof crypto<`u`&&typeof crypto.getRandomValues==`function`)crypto.getRandomValues(e);else for(let t=0;t<e.length;t++)e[t]=Math.floor(Math.random()*256);e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}var me=[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sep`,`oct`,`nov`,`dic`];function y(){return b(new Date)}function b(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function x(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function S(e,t){let n=x(e),r=x(t);return Math.round((r.getTime()-n.getTime())/864e5)}function C(e,t){let n=x(e);return n.setDate(n.getDate()+t),b(n)}function he(e,t){let n=x(e),r=n.getDate();return n.setMonth(n.getMonth()+t),n.getDate()!==r&&n.setDate(0),b(n)}function ge(e){let t=x(e);return`${t.getDate()} ${me[t.getMonth()]}`}function _e(e){let t=x(e);return`${String(t.getDate()).padStart(2,`0`)}/${String(t.getMonth()+1).padStart(2,`0`)}/${t.getFullYear()}`}var ve=[{nombre:`Internet`,monto:25,tipo:`fija`},{nombre:`Suscripción Claude`,monto:20,tipo:`fija`},{nombre:`Pasajes / transporte`,monto:20,tipo:`variable`},{nombre:`Comida`,monto:150,tipo:`variable`},{nombre:`Almuerzos en el trabajo`,monto:60,tipo:`variable`}],ye=[{id:`ahorro`,nombre:`Ahorro`,monto:200,acumula:!0,saldoAcumulado:0},{id:`imprevistos`,nombre:`Imprevistos`,monto:60,acumula:!0,saldoAcumulado:0},{id:`gustos`,nombre:`Gustos`,monto:50,acumula:!1,saldoAcumulado:0},{id:`reserva`,nombre:`Reserva`,monto:15,acumula:!0,saldoAcumulado:0}],be=[`configuracion`,`categorias`,`bolsillos`,`transacciones`,`ciclos`,`cierresSemana`,`metas`];async function xe(e){let t=e.transaction([`configuracion`,`categorias`,`bolsillos`],`readwrite`);await t.objectStore(`configuracion`).put({id:`principal`,ingresoMensual:600,diaCobroEsperado:12,umbralHormiga:5,fechaPrimerUso:y()});for(let e of ve)await t.objectStore(`categorias`).put({id:v(),...e});for(let e of ye)await t.objectStore(`bolsillos`).put(e);await t.done}async function Se(){let e=await _();await e.get(`configuracion`,`principal`)||await xe(e)}async function Ce(){let e=await _(),t=e.transaction(be,`readwrite`);for(let e of be)await t.objectStore(e).clear();await t.done,await xe(e)}function w(e){let t=Number.isFinite(e)?e:0,n=t.toFixed(2).split(`.`),r=n[0].replace(`-`,``),i=n[1],a=r.replace(/\B(?=(\d{3})+(?!\d))/g,`.`);return`${t<0?`-`:``}$${a},${i}`}function T(e){return Math.round((e+2**-52)*100)/100}var we=[`ahorro`,`imprevistos`,`gustos`,`reserva`];async function E(){return(await(await _()).getAll(`bolsillos`)).sort((e,t)=>we.indexOf(e.id)-we.indexOf(t.id))}async function Te(e){return(await _()).get(`bolsillos`,e)}async function Ee(e,t){let n=await _(),r=await n.get(`bolsillos`,e);if(!r)throw Error(`El bolsillo no existe`);let i={...r,monto:t};return await n.put(`bolsillos`,i),i}async function De(e,t){let n=await _(),r=await n.get(`bolsillos`,e);if(!r)throw Error(`El bolsillo no existe`);let i={...r,saldoAcumulado:T(r.saldoAcumulado+t)};return await n.put(`bolsillos`,i),i}async function D(){return(await(await _()).getAll(`ciclos`)).find(e=>e.fechaFin===null)||null}async function Oe(){return await D()===null}async function ke(){return(await(await _()).getAll(`ciclos`)).sort((e,t)=>e.fechaInicio<t.fechaInicio?1:-1)}async function Ae(e){let t=await _(),n=await D();if(n){let r=C(e,-1);await t.put(`ciclos`,{...n,fechaFin:r})}let r={id:v(),fechaInicio:e,fechaFin:null};await t.put(`ciclos`,r);let i=await E();for(let e of i)e.acumula&&await De(e.id,e.monto);return r}async function O(){return(await _()).get(`configuracion`,`principal`)}async function je(e){let t=await _(),n={...await t.get(`configuracion`,`principal`),...e};return await t.put(`configuracion`,n),n}async function k(){return(await(await _()).getAll(`categorias`)).sort((e,t)=>e.nombre.localeCompare(t.nombre,`es`))}async function Me(e){let t=await _(),n={id:v(),...e};return await t.put(`categorias`,n),n}async function Ne(e,t){let n=await _(),r=await n.get(`categorias`,e);if(!r)throw Error(`La categoría no existe`);let i={...r,...t};return await n.put(`categorias`,i),i}async function Pe(e){await(await _()).delete(`categorias`,e)}async function A(){return(await k()).reduce((e,t)=>e+t.monto,0)}async function j(e,t){if(!e||e.origenTipo!==`bolsillo`)return;let n=await Te(e.origenId);n&&n.acumula&&await De(n.id,t*e.monto)}async function Fe(e){if(!e.origenTipo||!e.origenId)throw Error(`Toda transacción necesita un origen (categoría o bolsillo)`);if(!(e.monto>0))throw Error(`El monto debe ser mayor a cero`);if(e.origenTipo===`bolsillo`&&e.origenId===`ahorro`&&!e.confirmoRetiroAhorro)throw Error(`Un retiro de Ahorro necesita confirmación explícita`);let t={id:v(),fecha:e.fecha||y(),monto:T(e.monto),nota:e.nota||``,origenTipo:e.origenTipo,origenId:e.origenId,creadoEn:Date.now()};return await(await _()).put(`transacciones`,t),await j(t,-1),t}async function Ie(e,t){let n=await _(),r=await n.get(`transacciones`,e);if(!r)throw Error(`La transacción no existe`);let i={...r,...t};return t.monto!==void 0&&(i.monto=T(t.monto)),await j(r,1),await n.put(`transacciones`,i),await j(i,-1),i}async function Le(e){let t=await _(),n=await t.get(`transacciones`,e);await t.delete(`transacciones`,e),await j(n,1)}async function M(e={}){let t=await(await _()).getAll(`transacciones`);return e.desde&&(t=t.filter(t=>t.fecha>=e.desde)),e.hasta&&(t=t.filter(t=>t.fecha<=e.hasta)),e.origenId&&(t=t.filter(t=>t.origenId===e.origenId)),t.sort((e,t)=>e.fecha===t.fecha?t.creadoEn-e.creadoEn:e.fecha<t.fecha?1:-1)}async function N(e,t,n){return T((await M({origenId:e,desde:t,hasta:n})).reduce((e,t)=>e+t.monto,0))}async function Re(){let e=await D();return e?{inicio:e.fechaInicio,fin:y(),enModoSeguimiento:!1,ciclo:e}:{inicio:(await O()).fechaPrimerUso,fin:y(),enModoSeguimiento:!0,ciclo:null}}async function ze(){let{inicio:e,fin:t,enModoSeguimiento:n}=await Re(),[r,i,a]=await Promise.all([k(),E(),M({desde:e,hasta:t})]),o=e=>T(a.filter(t=>t.origenId===e).reduce((e,t)=>e+t.monto,0));return{categorias:r.map(e=>({tipo:`categoria`,id:e.id,nombre:e.nombre,monto:e.monto,tipoGasto:e.tipo,gastado:o(e.id)})),bolsillos:i.map(e=>({tipo:`bolsillo`,id:e.id,nombre:e.nombre,monto:e.monto,acumula:e.acumula,saldoAcumulado:e.saldoAcumulado,gastado:o(e.id)})),inicio:e,fin:t,enModoSeguimiento:n}}function Be(e,t,n){return`${e}__${t}__${n}`}async function Ve(e,t,n){return(await _()).get(`cierresSemana`,Be(e,t,n))}async function He(e){let t=await _(),n={id:Be(e.cicloId,e.origenId,e.semanaNumero),...e};return await t.put(`cierresSemana`,n),n}async function Ue(e,t,n){let r=await Ve(e,t,n);return r&&r.decision===`siguienteSemana`?r.sobrante:0}function We(e){return C(he(e,1),-1)}function Ge(e,t){let n=S(e,t)+1,r=Math.max(1,Math.ceil(n/7)),i=[];for(let n=0;n<r;n++){let r=C(e,n*7),a=C(r,6),o=a>t?t:a,s=S(r,o)+1;i.push({numero:n+1,inicio:r,fin:o,dias:s})}return i}function Ke(e,t){return e.find(e=>t>=e.inicio&&t<=e.fin)||(t<e[0].inicio?e[0]:e[e.length-1])}function qe(e,t,n){return n<=0?0:T(e*t.dias/n)}var Je=90,Ye=75,Xe=20;function P({presupuesto:e,gastado:t,diasTranscurridos:n,diasTotales:r}){let i=T(e-t),a=Math.max(r-n,0);if(e<=0)return{estado:t>0?`pasado`:`verde`,restante:i,diasRestantes:a,montoPorDia:i,porcentajeGastado:t>0?100:0,porcentajeTiempo:0};let o=t/e*100,s=r>0?n/r*100:100,c=a>0?T(i/a):i,l;return l=t>=e?`pasado`:o>=Je?`rojo`:o>=Ye||o-s>Xe?`amarillo`:`verde`,{estado:l,restante:i,diasRestantes:a,montoPorDia:c,porcentajeGastado:o,porcentajeTiempo:s}}function F(e,t){let{estado:n,restante:r,diasRestantes:i,montoPorDia:a}=t,o=`${i} día${i===1?``:`s`}`;return n===`pasado`?`Te excediste en ${e} por ${w(Math.abs(r))}. Puedes cubrirlo con Gustos, Reserva o Imprevistos — nunca con tu Ahorro sin confirmarlo antes.`:n===`rojo`?`Cuidado con ${e}: te quedan ${w(r)} para ${o} (~${w(a)}/día). Frena el resto del período.`:n===`amarillo`?`Vas rápido en ${e}: te quedan ${w(r)} para ${o} (~${w(a)}/día).`:`Vas bien en ${e}: te quedan ${w(r)} para ${o}.`}var I=`gustos`;async function L(){let e=await D();if(!e)return null;let t=y(),n=e.fechaFin||We(e.fechaInicio),r=S(e.fechaInicio,n)+1,i=Ge(e.fechaInicio,n);return{ciclo:e,fechaFin:n,totalDias:r,semanas:i,semanaActual:Ke(i,t),hoy:t}}async function Ze(e,t){let{ciclo:n,totalDias:r,semanaActual:i}=t,[a,o]=await Promise.all([N(e.id,i.inicio,i.fin),i.numero>1?Ue(n.id,e.id,i.numero-1):Promise.resolve(0)]),s=T(qe(e.monto,i,r)+o),c=P({presupuesto:s,gastado:a,diasTranscurridos:Math.min(Math.max(S(i.inicio,t.hoy)+1,0),i.dias),diasTotales:i.dias});return{...c,presupuesto:s,gastado:a,mensaje:F(e.nombre,c)}}async function Qe(e,t){let{ciclo:n,totalDias:r,hoy:i}=t,a=await N(e.id,n.fechaInicio,i),o=Math.min(Math.max(S(n.fechaInicio,i)+1,0),r),s=P({presupuesto:e.monto,gastado:a,diasTranscurridos:o,diasTotales:r});return{...s,presupuesto:e.monto,gastado:a,mensaje:F(e.nombre,s)}}async function $e(){let e=await L(),[t,n]=await Promise.all([k(),E()]);if(!e)return{enModoSeguimiento:!0,infoCiclo:null,conSemaforo:[],sinSemaforo:{categorias:t,bolsillos:n}};let r=t.filter(e=>e.tipo===`fija`),i=t.filter(e=>e.tipo===`variable`),a=n.find(e=>e.id===I),o=n.filter(e=>e.id!==I);return{enModoSeguimiento:!1,infoCiclo:e,conSemaforo:await Promise.all([...i.map(async t=>({tipo:`categoria`,id:t.id,nombre:t.nombre,periodo:`semana`,...await Ze(t,e)})),(async()=>({tipo:`bolsillo`,id:a.id,nombre:a.nombre,periodo:`mes`,...await Qe(a,e)}))()]),sinSemaforo:{categoriasFijas:r,otrosBolsillos:o}}}async function et(e,t,n){let r=await L();if(!r)return null;if(e===`bolsillo`&&t===I){let e=(await E()).find(e=>e.id===I),t=await Qe(e,r);return tt(e.nombre,t,n,r.totalDias,r.totalDias)}if(e===`categoria`){let e=(await k()).find(e=>e.id===t);if(!e||e.tipo!==`variable`)return null;let i=await Ze(e,r),a=Math.min(Math.max(S(r.semanaActual.inicio,r.hoy)+1,0),r.semanaActual.dias);return tt(e.nombre,i,n,a,r.semanaActual.dias)}return null}function tt(e,t,n,r,i){let a=P({presupuesto:t.presupuesto,gastado:T(t.gastado+n),diasTranscurridos:r,diasTotales:i});return{...a,mensaje:F(e,a)}}async function nt(){let e=await L();if(!e)return[];let t=(await k()).filter(e=>e.tipo===`variable`),n=[];for(let r of t)for(let t of e.semanaActual.numero>1?e.semanas:[]){if(t.fin>=e.hoy||t.numero>=e.semanaActual.numero||await Ve(e.ciclo.id,r.id,t.numero))continue;let i=T(qe(r.monto,t,e.totalDias)-await N(r.id,t.inicio,t.fin));i>.01&&n.push({cicloId:e.ciclo.id,origenId:r.id,nombre:r.nombre,semanaNumero:t.numero,sobrante:i})}return n}async function rt({cicloId:e,origenId:t,semanaNumero:n,sobrante:r,decision:i}){if(await He({cicloId:e,origenId:t,semanaNumero:n,sobrante:r,decision:i}),i===`ahorro`){let e=await _(),t=await e.get(`bolsillos`,`ahorro`);await e.put(`bolsillos`,{...t,saldoAcumulado:T(t.saldoAcumulado+r)})}}var R=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,z={inicio:R(`<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>`),categorias:R(`<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>`),metas:R(`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>`),resumen:R(`<path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V7"/><path d="M17 16v-7"/>`),ajustes:R(`<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>`),mas:R(`<path d="M12 5v14"/><path d="M5 12h14"/>`),historial:R(`<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/>`),flechas:R(`<path d="M8 19V5"/><path d="m4.5 8.5 3.5-3.5 3.5 3.5"/><path d="M16 5v14"/><path d="m12.5 15.5 3.5 3.5 3.5-3.5"/>`),atras:R(`<path d="M15 5l-7 7 7 7"/>`),cerrar:R(`<path d="M6 6l12 12"/><path d="M18 6 6 18"/>`),editar:R(`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>`),subir:R(`<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>`),bajar:R(`<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>`),abajo:R(`<path d="m6 9 6 6 6-6"/>`),billetera:R(`<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor"/>`),repetir:R(`<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>`)};Object.assign(z,{calendario:R(`<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16"/><path d="M9 3v4"/><path d="M15 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>`),derecha:R(`<path d="m9 5 7 7-7 7"/>`),usuario:R(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>`),ahorro:R(`<path d="M5 11a7 6 0 0 1 13-2h1.5v3.5L18 14a7 6 0 0 1-3 2.6V19h-3v-1.5h-2V19H7v-2.8A6 6 0 0 1 5 11z"/><circle cx="15" cy="10.5" r=".8" fill="currentColor"/>`)});var it={ahorro:e=>`Pasa ${w(e)} a tu cuenta de Ahorro`,imprevistos:e=>`Aparta ${w(e)} para Imprevistos`,gustos:e=>`Aparta ${w(e)} para Gustos`,reserva:e=>`Aparta ${w(e)} para Reserva`};async function at(){let[e,t]=await Promise.all([A(),E()]),n=[{id:`esenciales`,texto:`Aparta ${w(e)} para tus Esenciales (Internet, Comida, etc.)`},...t.map(e=>({id:e.id,texto:it[e.id](e.monto)}))],r=document.createElement(`div`);r.className=`panel-fondo`,r.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Págate primero</h2>
        <button class="btn-icono" id="btn-cerrar-checklist" aria-label="Cerrar">${z.cerrar}</button>
      </div>

      <p class="texto-tenue" style="margin: 0 4px 16px; font-size: 14px;">
        Separa la plata de verdad (transferencias, sobres, lo que uses) y marca cada paso.
      </p>

      <div id="lista-pasos">
        ${n.map(e=>`
              <label class="tarjeta" style="display:flex; align-items:center; gap:14px; margin-bottom:8px; cursor:pointer;">
                <input type="checkbox" class="check" data-paso="${e.id}" />
                <span style="font-size: 15px;">${e.texto}</span>
              </label>
            `).join(``)}
      </div>

      <div class="campo" style="margin-top: 16px;">
        <label>Fecha en la que cobraste</label>
        <input type="date" id="input-fecha-cobro" value="${y()}" />
      </div>

      <button type="button" class="btn btn-principal btn-grande btn-bloque" id="btn-confirmar-cobro" disabled>
        Confirmar cobro
      </button>
    </div>
  `,document.body.appendChild(r);let i=r.querySelectorAll(`input[type="checkbox"]`),a=r.querySelector(`#btn-confirmar-cobro`);i.forEach(e=>{e.addEventListener(`change`,()=>{a.disabled=![...i].every(e=>e.checked)})}),r.querySelector(`#btn-cerrar-checklist`).addEventListener(`click`,()=>r.remove()),r.addEventListener(`click`,e=>{e.target===r&&r.remove()}),a.addEventListener(`click`,async()=>{a.disabled=!0,await Ae(r.querySelector(`#input-fecha-cobro`).value||y()),r.remove(),await $()})}var ot=[`#14b8a6`,`#0ea5e9`,`#4f46e5`,`#8b5cf6`,`#d946ef`,`#ec4899`];function B(e){let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)>>>0;return ot[t%ot.length]}function V({titulo:e,mensaje:t,claseAlerta:n=`alerta-info`,textoConfirmar:r=`Continuar`,textoCancelar:i=`Cancelar`}){return new Promise(a=>{let o=document.createElement(`div`);o.className=`panel-fondo`,o.innerHTML=`
      <div class="panel-hoja">
        <div class="alerta ${n}">
          <p class="alerta__titulo">${e}</p>
          <p>${t}</p>
        </div>
        <div style="display:flex; flex-direction: column; gap: 8px;">
          <button class="btn btn-principal btn-grande btn-bloque" id="btn-confirmar">${r}</button>
          <button class="btn btn-fantasma btn-bloque" id="btn-cancelar">${i}</button>
        </div>
      </div>
    `;let s=e=>{o.remove(),a(e)};o.querySelector(`#btn-confirmar`).addEventListener(`click`,()=>s(!0)),o.querySelector(`#btn-cancelar`).addEventListener(`click`,()=>s(!1)),o.addEventListener(`click`,e=>{e.target===o&&s(!1)}),document.body.appendChild(o)})}var H=`0`,U=null,W=!1;function st(){return`$${H}`}function ct(){return parseFloat(H.replace(`,`,`.`))||0}function lt(){H=`0`,U=null,W=!1}async function ut(){lt();let e=await ze(),t=document.createElement(`div`);t.className=`panel-fondo`,t.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Registrar gasto</h2>
        <button class="btn-icono" id="btn-cerrar-registro" aria-label="Cerrar">${z.cerrar}</button>
      </div>

      <div class="monto-mostrado" id="monto-mostrado">${st()}</div>

      <div class="teclado-numerico" id="teclado-numerico">
        ${[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`,`,`0`,`⌫`].map(e=>`<button type="button" data-tecla="${e}">${e}</button>`).join(``)}
      </div>

      <div class="campo" style="margin-top: 24px;">
        <label>¿De dónde sale?</label>
        <div class="selector-categorias" id="selector-origenes">
          ${[...e.categorias,...e.bolsillos.filter(e=>e.id!==`ahorro`)].map(e=>`
                <button
                  type="button"
                  class="chip-categoria"
                  style="--color-identidad: ${B(e.id)};"
                  data-tipo="${e.tipo}"
                  data-id="${e.id}"
                  data-nombre="${e.nombre}"
                >
                  <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
                  <span class="chip-categoria__textos">
                    <span class="chip-categoria__nombre">${e.nombre}</span>
                    <span class="chip-categoria__saldo">${w(e.gastado)} / ${w(e.monto)}</span>
                  </span>
                </button>
              `).join(``)}
        </div>
        <button type="button" class="btn btn-fantasma btn-chico btn-bloque" id="btn-retirar-ahorro" style="margin-top: 8px;">
          Retirar de tu Ahorro (necesita confirmación)
        </button>
      </div>

      <div class="campo">
        <label>Nota (opcional)</label>
        <input type="text" id="input-nota" placeholder="Ej: almuerzo con cliente" maxlength="80" />
      </div>

      <div class="campo">
        <label>Fecha</label>
        <input type="date" id="input-fecha" max="${y()}" value="${y()}" />
      </div>

      <button type="button" class="btn btn-principal btn-grande btn-bloque" id="btn-guardar-gasto" disabled>
        Guardar
      </button>
    </div>
  `,document.body.appendChild(t),_t(t)}function dt(e){e.remove()}var ft={amarillo:`alerta-amarilla`,rojo:`alerta-roja`,pasado:`alerta-roja`},pt={amarillo:`Vas rápido`,rojo:`Cuidado`,pasado:`Te vas a exceder`};async function mt(e){let t=await et(U.tipo,U.id,e);return!t||t.estado===`verde`||V({titulo:pt[t.estado],mensaje:t.mensaje,claseAlerta:ft[t.estado],textoConfirmar:`Registrar de todas formas`,textoCancelar:`Mejor no`})}function ht(e){let t=e.querySelector(`#btn-guardar-gasto`);t.disabled=!(ct()>0&&U!==null)}function gt(e,t){e.querySelectorAll(`.chip-categoria`).forEach(e=>e.classList.remove(`activo`)),t.classList.add(`activo`),U={tipo:t.dataset.tipo,id:t.dataset.id,nombre:t.dataset.nombre},W=!1,ht(e)}function _t(e){e.querySelector(`#btn-cerrar-registro`).addEventListener(`click`,()=>dt(e)),e.addEventListener(`click`,t=>{t.target===e&&dt(e)}),e.querySelector(`#teclado-numerico`).addEventListener(`click`,t=>{let n=t.target.closest(`button[data-tecla]`);if(!n)return;let r=n.dataset.tecla;if(r===`⌫`)H=H.length>1?H.slice(0,-1):`0`;else if(r===`,`)H.includes(`,`)||(H+=`,`);else{let[,e]=H.split(`,`);if(e!==void 0&&e.length>=2)return;H=H===`0`?r:H+r}e.querySelector(`#monto-mostrado`).textContent=st(),ht(e)}),e.querySelector(`#selector-origenes`).addEventListener(`click`,t=>{let n=t.target.closest(`.chip-categoria`);n&&gt(e,n)}),e.querySelector(`#btn-retirar-ahorro`).addEventListener(`click`,async()=>{await V({titulo:`Estás por tocar tu Ahorro`,mensaje:`Este dinero es tu fondo de emergencia y tus metas. ¿Seguro que quieres retirar de ahí?`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, retirar de mi Ahorro`,textoCancelar:`Mejor no`})&&(W=!0,e.querySelectorAll(`.chip-categoria`).forEach(e=>e.classList.remove(`activo`)),U={tipo:`bolsillo`,id:`ahorro`,nombre:`Ahorro`},ht(e))}),e.querySelector(`#btn-guardar-gasto`).addEventListener(`click`,async()=>{let t=e.querySelector(`#btn-guardar-gasto`);t.disabled=!0;let n=ct();if(!await mt(n)){t.disabled=!1;return}try{await Fe({monto:n,origenTipo:U.tipo,origenId:U.id,nota:e.querySelector(`#input-nota`).value.trim(),fecha:e.querySelector(`#input-fecha`).value||y(),confirmoRetiroAhorro:W}),dt(e),await $()}catch(e){alert(`No se pudo guardar el gasto: ${e.message}`),t.disabled=!1}})}function G({titulo:e,izquierda:t=``,derecha:n=``}){return`
    <div class="hero__barra">
      ${t}
      <h1 class="hero__titulo">${e}</h1>
      ${n}
    </div>
  `}function K({icono:e,etiqueta:t,href:n,id:r,extraClase:i=``}){return n?`<a class="circulo ${i}" href="${n}" aria-label="${t}">${z[e]}</a>`:`<button class="circulo ${i}" type="button" id="${r}" aria-label="${t}">${z[e]}</button>`}function vt(e){return K({icono:`atras`,etiqueta:`Volver`,href:e,extraClase:`circulo--volver`})}function yt(e){let t=w(e),n=t.startsWith(`-`),r=t.replace(`-`,``).replace(`$`,``);return`<p class="hero__cifra">${n?`−`:``}<span class="moneda">$</span>${r}</p>`}function q({icono:e=`calendario`,etiqueta:t,monto:n,secundario:r}){return`
    <div class="panel-principal">
      <p class="hero__etiqueta">${z[e]}${t}</p>
      ${yt(n)}
      ${r?`<div class="hero__divisor"></div>
             <p class="hero__etiqueta">${z[r.icono||`calendario`]}${r.etiqueta}</p>
             <p class="hero__sub"><strong>${r.valor}</strong></p>`:``}
    </div>
  `}function bt(e,t){let n=t||`Categoría eliminada`,r=n.trim().charAt(0).toUpperCase()||`?`,i=e.fecha===y(),a=i?`Hoy`:ge(e.fecha);return`
    <div
      class="fila-lista movimiento"
      data-editar-transaccion="${e.id}"
      style="cursor:pointer; --color-identidad: ${B(e.origenId)};"
    >
      <span class="avatar">${r}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${e.nota||n}</p>
        <p class="movimiento__detalle ${i?`es-hoy`:``}">${a}</p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${w(e.monto)}</p>
        ${e.nota?`<p class="movimiento__detalle">${n}</p>`:``}
      </div>
    </div>
  `}var xt=null;async function St(e){xt=e;let[t,n,r,i]=await Promise.all([ze(),O(),$e(),M()]),a=[...t.categorias,...t.bolsillos],o=new Map(a.map(e=>[e.id,e.gastado])),s=new Map(a.map(e=>[e.id,e.nombre])),c=a.reduce((e,t)=>e+t.gastado,0),l=r.enModoSeguimiento?[]:await nt(),u=r.conSemaforo.filter(e=>e.estado!==`verde`),d=t.bolsillos.find(e=>e.id===`ahorro`),f=i.slice(0,5),p=r.enModoSeguimiento,m=p?t.categorias.filter(e=>e.tipoGasto===`variable`).map(Pt):r.conSemaforo.map(Nt),h=p?t.categorias.filter(e=>e.tipoGasto===`fija`):r.sinSemaforo.categoriasFijas,ee=p?t.bolsillos.filter(e=>e.id!==`ahorro`):r.sinSemaforo.otrosBolsillos.filter(e=>e.id!==`ahorro`).map(e=>({...e,gastado:o.get(e.id)||0}));e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Hoy`,derecha:K({icono:`historial`,etiqueta:`Historial de gastos`,href:`#/historial`})})}

        <div class="hero__grid">
          ${q({etiqueta:`Gastado este período`,monto:c,secundario:{icono:`billetera`,etiqueta:`Ingreso del mes`,valor:w(n.ingresoMensual)}})}
          <a class="cuadro" href="#/categorias">
            ${wt(a.filter(e=>e.id!==`ahorro`))}
            <p class="cuadro__grande">${a.length}<small>activas</small></p>
          </a>
        </div>

        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-hero-registrar">${z.mas}Registrar gasto</button>
        </div>
      </header>

      <div class="cuerpo">
        ${p?Et():``}
        ${!p&&Tt(r.infoCiclo)?Dt():``}

        ${u.length>0?`<div class="seccion"><h3 class="seccion__titulo">Alertas</h3></div>${u.map(Ot).join(``)}`:``}

        ${l.map(kt).join(``)}

        <div class="seccion">
          <h3 class="seccion__titulo">Esta semana</h3>
          ${p?``:`<span class="seccion__enlace">Semana ${r.infoCiclo.semanaActual.numero} de ${r.infoCiclo.semanas.length}</span>`}
        </div>
        <div class="carrusel">${m.join(``)}</div>

        <div class="seccion">
          <a class="seccion__titulo" href="#/historial">Movimientos ${z.derecha}</a>
          <a class="seccion__enlace" href="#/historial">Ver todo</a>
        </div>
        ${f.length>0?`<div class="lista">${f.map(e=>bt(e,s.get(e.origenId))).join(``)}</div>`:`<div class="tarjeta texto-tenue">Todavía no registras gastos. Toca el botón + para empezar.</div>`}

        ${h.length>0?`<div class="seccion"><h3 class="seccion__titulo">Fijos del mes</h3></div>
               <div class="lista">${h.map(e=>Ft(e,o.get(e.id)||0)).join(``)}</div>`:``}

        <div class="seccion"><h3 class="seccion__titulo">Bolsillos</h3></div>
        <div class="lista">${ee.map(It).join(``)}</div>

        <div class="seccion"><h3 class="seccion__titulo">Ahorro</h3></div>
        ${Lt(d)}
      </div>
    </div>
  `,Rt(e,l)}var Ct=[[22,0],[56,4],[0,28],[34,32],[66,40],[8,58],[44,62]];function wt(e){return`
    <div class="racimo" aria-hidden="true">
      ${e.slice(0,Ct.length).map((e,t)=>{let[n,r]=Ct[t];return`<span class="avatar" style="left:${n}%; top:${r}px; --color-identidad:${B(e.id)};">${e.nombre.trim().charAt(0).toUpperCase()}</span>`}).join(``)}
    </div>
  `}function Tt(e){return e.semanaActual.numero===e.semanas.length}function Et(){return`
    <div class="tarjeta-destacada" style="margin-top: 8px;">
      <p class="estado">Modo seguimiento</p>
      <p style="margin-top: 8px; font-size: 15px; color: var(--color-texto-suave);">
        Todavía no confirmas tu día de cobro. Sigue registrando tus gastos con normalidad:
        cuando te paguen, toca el botón de abajo y ahí arranca tu presupuesto semanal completo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `}function Dt(){return`
    <div class="tarjeta-destacada" style="margin-top: 8px;">
      <p class="estado">¿Ya cobraste?</p>
      <p style="margin-top: 8px; font-size: 15px; color: var(--color-texto-suave);">
        Estás en la última semana de tu ciclo. En cuanto te paguen, toca aquí para separar tu
        plata y arrancar el nuevo ciclo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `}function Ot(e){return`
    <div class="alerta ${e.estado===`amarillo`?`alerta-amarilla`:`alerta-roja`}">
      <p class="alerta__titulo">${e.nombre}</p>
      <p>${e.mensaje}</p>
    </div>
  `}function kt(e){return`
    <div class="alerta alerta-info">
      <p class="alerta__titulo">Te sobró en ${e.nombre} (semana ${e.semanaNumero})</p>
      <p>Te quedaron ${w(e.sobrante)} sin gastar. ¿Qué quieres hacer con eso?</p>
      <div style="display:flex; gap:8px; margin-top: 12px; flex-wrap: wrap;">
        <button class="btn btn-principal btn-chico" data-sobrante-ahorro="${e.origenId}__${e.semanaNumero}">Pasar a Ahorro</button>
        <button class="btn btn-fantasma btn-chico" data-sobrante-semana="${e.origenId}__${e.semanaNumero}">Usar la próxima semana</button>
      </div>
    </div>
  `}var At={amarillo:`Atención`,rojo:`Cuidado`,pasado:`Excedido`,verde:`Vas bien`},jt={amarillo:`estado-amarillo`,rojo:`estado-rojo`,pasado:`estado-rojo`,verde:`estado-verde`},Mt={amarillo:`es-amarillo`,rojo:`es-rojo`,pasado:`es-rojo`,verde:`es-identidad`};function J(e){return e.trim().charAt(0).toUpperCase()}function Nt(e){let t=e.presupuesto>0?Math.min(100,e.gastado/e.presupuesto*100):100,n=e.periodo===`semana`?`esta semana`:`este mes`;return`
    <div class="tarjeta-carrusel" style="--color-identidad: ${B(e.id)};">
      <div class="tarjeta-carrusel__arriba">
        <span class="avatar">${J(e.nombre)}</span>
        <span class="estado ${jt[e.estado]}">${At[e.estado]}</span>
      </div>
      <div>
        <p class="tarjeta-carrusel__nombre">${e.nombre}</p>
        <p class="tarjeta-carrusel__detalle">${w(e.gastado)} de ${w(e.presupuesto)} ${n}</p>
        <div class="barra-progreso">
          <div class="barra-progreso__relleno ${Mt[e.estado]}" style="width: ${t}%;"></div>
        </div>
      </div>
    </div>
  `}function Pt(e){let t=e.monto>0?Math.min(100,e.gastado/e.monto*100):0;return`
    <div class="tarjeta-carrusel" style="--color-identidad: ${B(e.id)};">
      <div class="tarjeta-carrusel__arriba">
        <span class="avatar">${J(e.nombre)}</span>
        <span class="estado" style="color: var(--color-texto-suave);">Variable</span>
      </div>
      <div>
        <p class="tarjeta-carrusel__nombre">${e.nombre}</p>
        <p class="tarjeta-carrusel__detalle">${w(e.gastado)} de ${w(e.monto)} al mes</p>
        <div class="barra-progreso">
          <div class="barra-progreso__relleno es-identidad" style="width: ${t}%;"></div>
        </div>
      </div>
    </div>
  `}function Ft(e,t){let n=t>0;return`
    <div class="fila-lista movimiento" style="--color-identidad: ${B(e.id)};">
      <span class="avatar">${J(e.nombre)}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${e.nombre}</p>
        <p class="movimiento__detalle" style="color: ${n?`var(--color-verde)`:`var(--color-acento)`};">
          ${n?`Pagado este mes`:`Pendiente de pago`}
        </p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${w(e.monto)}</p>
        <p class="movimiento__detalle">Mensual ${z.repetir}</p>
      </div>
    </div>
  `}function It(e){let t=e.acumula?`Colchón: ${w(e.saldoAcumulado||0)}`:`No se acumula`;return`
    <div class="fila-lista movimiento" style="--color-identidad: ${B(e.id)};">
      <span class="avatar">${J(e.nombre)}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${e.nombre}</p>
        <p class="movimiento__detalle">${t}</p>
      </div>
      <div class="movimiento__lado">
        <p class="movimiento__monto">${w(e.gastado||0)}</p>
        <p class="movimiento__detalle">de ${w(e.monto)}</p>
      </div>
    </div>
  `}function Lt(e){return`
    <div class="tarjeta-destacada">
      <div class="tarjeta__cabecera">
        <span class="estado estado-verde">Protegido</span>
        <span class="texto-tenue" style="font-size: 14px;">${w(e.monto)} / mes</span>
      </div>
      <p class="cifra-grande" style="margin-top: 14px;">${w(e.saldoAcumulado||0)}</p>
      <p class="tarjeta__nota">
        Este dinero no se gasta directo. Se separa el día de cobro y se guarda para tu fondo
        de emergencia y tus metas.
      </p>
    </div>
  `}function Rt(e,t){e.querySelector(`#btn-hero-registrar`).addEventListener(`click`,ut);let n=e.querySelector(`#btn-ya-cobre`);n&&n.addEventListener(`click`,()=>at()),e.querySelectorAll(`[data-sobrante-ahorro]`).forEach(e=>{e.addEventListener(`click`,async()=>{let[n,r]=e.dataset.sobranteAhorro.split(`__`);await rt({...t.find(e=>e.origenId===n&&String(e.semanaNumero)===r),decision:`ahorro`}),await St(xt)})}),e.querySelectorAll(`[data-sobrante-semana]`).forEach(e=>{e.addEventListener(`click`,async()=>{let[n,r]=e.dataset.sobranteSemana.split(`__`);await rt({...t.find(e=>e.origenId===n&&String(e.semanaNumero)===r),decision:`siguienteSemana`}),await St(xt)})}),e.querySelectorAll(`[data-editar-transaccion]`).forEach(e=>{e.addEventListener(`click`,()=>{window.location.hash=`#/historial`})})}async function zt(e){let t=await k(),n=t.reduce((e,t)=>e+t.monto,0),r=t.filter(e=>e.tipo===`fija`).length,i=t.length-r;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Categorías`})}
        ${q({etiqueta:`Esenciales al mes`,monto:n,secundario:{icono:`categorias`,etiqueta:`Tus categorías`,valor:`${r} fija${r===1?``:`s`} · ${i} variable${i===1?``:`s`}`}})}
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-categoria">${z.mas}Nueva categoría</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion">
          <h3 class="seccion__titulo">Tus categorías</h3>
          <span class="texto-tenue" style="font-size: 13px;">Toca una para editarla</span>
        </div>
        ${t.length?`<div class="lista">${t.map(Bt).join(``)}</div>`:`<div class="tarjeta texto-tenue">Todavía no tienes categorías.</div>`}
      </div>
    </div>
  `,e.querySelector(`#btn-nueva-categoria`).addEventListener(`click`,()=>Vt(null)),e.querySelectorAll(`[data-editar]`).forEach(e=>{e.addEventListener(`click`,()=>{Vt(t.find(t=>t.id===e.dataset.editar))})})}function Bt(e){return`
    <div class="fila-lista movimiento" data-editar="${e.id}" style="cursor:pointer; --color-identidad: ${B(e.id)};">
      <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${e.nombre}</p>
        <p class="movimiento__detalle">${e.tipo===`fija`?`Fija · pago único`:`Variable · por semana`}</p>
      </div>
      <span class="movimiento__monto">${w(e.monto)}</span>
    </div>
  `}function Vt(e){let t=e!==null,n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${t?`Editar categoría`:`Nueva categoría`}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${z.cerrar}</button>
      </div>

      <form id="form-categoria">
        <div class="campo">
          <label>Nombre</label>
          <input type="text" id="campo-nombre" required maxlength="40" value="${t?e.nombre:``}" />
        </div>

        <div class="campo">
          <label>Monto mensual</label>
          <input type="number" id="campo-monto" required min="0" step="0.01" value="${t?e.monto:``}" />
        </div>

        <div class="campo">
          <label>Tipo</label>
          <div class="campo-radios">
            <label>
              <input type="radio" name="tipo" value="fija" ${t&&e.tipo===`fija`?`checked`:``} />
              <span>Fija (pago único)</span>
            </label>
            <label>
              <input type="radio" name="tipo" value="variable" ${!t||e.tipo===`variable`?`checked`:``} />
              <span>Variable (por semana)</span>
            </label>
          </div>
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        ${t?`<button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-categoria" style="margin-top: 12px;">Borrar categoría</button>`:``}
      </form>
    </div>
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-categoria`).addEventListener(`submit`,async r=>{r.preventDefault();let i={nombre:n.querySelector(`#campo-nombre`).value.trim(),monto:parseFloat(n.querySelector(`#campo-monto`).value)||0,tipo:n.querySelector(`input[name="tipo"]:checked`).value};t?await Ne(e.id,i):await Me(i),n.remove(),await $()});let r=n.querySelector(`#btn-borrar-categoria`);r&&r.addEventListener(`click`,async()=>{window.confirm(`¿Borrar la categoría "${e.nombre}"? Esto no se puede deshacer.`)&&(await Pe(e.id),n.remove(),await $())})}async function Ht(){return(await(await _()).getAll(`metas`)).sort((e,t)=>e.orden-t.orden)}async function Ut(e){let t=await _(),n=await Ht(),r={id:v(),nombre:e.nombre,precioObjetivo:e.precioObjetivo,fechaObjetivo:e.fechaObjetivo||null,orden:n.length,creadaEn:Date.now()};return await t.put(`metas`,r),r}async function Wt(e,t){let n=await _(),r=await n.get(`metas`,e);if(!r)throw Error(`La meta no existe`);let i={...r,...t};return await n.put(`metas`,i),i}async function Gt(e){await(await _()).delete(`metas`,e)}async function Kt(e,t){let n=await _(),r=await Ht(),i=r.findIndex(t=>t.id===e),a=t===`arriba`?i-1:i+1;if(i===-1||a<0||a>=r.length)return;let o=r[i].orden;r[i].orden=r[a].orden,r[a].orden=o,await n.put(`metas`,r[i]),await n.put(`metas`,r[a])}function qt(e,t,n){let r=Math.max(e,0),i=0;return t.map(t=>{i=T(i+t.objetivo);let a=T(Math.min(r,t.objetivo));r=T(r-a);let o=T(Math.max(t.objetivo-a,0)),s=o<=0,c=T(Math.max(i-e,0)),l=s||n<=0?s?0:null:Math.ceil(c/n);return{id:t.id,objetivo:t.objetivo,asignado:a,faltante:o,completado:s,mesesEstimados:l}})}function Jt(e,t){return t==null?null:he(e,t)}var Yt=`fondo-emergencia`;async function Xt(){let[e,t,n]=await Promise.all([Te(`ahorro`),A(),Ht()]),r=[{id:Yt,objetivo:t},...n.map(e=>({id:e.id,objetivo:e.precioObjetivo}))],i=qt(e.saldoAcumulado,r,e.monto),a=y();return i.map(t=>{let r=t.id===Yt,i=r?null:n.find(e=>e.id===t.id),o=Jt(a,t.mesesEstimados),s=null;return!r&&i?.fechaObjetivo&&o&&!t.completado&&(s=S(i.fechaObjetivo,o)<=0?`a-tiempo`:`atrasado`),{...t,esFondoEmergencia:r,nombre:r?`Fondo de emergencia`:i.nombre,fechaObjetivoUsuario:r?null:i.fechaObjetivo,fechaEstimada:o,comparacionFecha:s,ahorroMensual:e.monto}})}async function Zt(e){let t=await Xt(),n=t[0]?.ahorroMensual??0,r=t.findIndex(e=>!e.completado);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Metas de ahorro`})}
        ${q({icono:`ahorro`,etiqueta:`Ahorras cada mes`,monto:n})}
        <p class="hero__sub" style="margin: 12px 4px 0; font-size: 14px;">Se llena primero la meta de arriba; al completarse, sigue la siguiente.</p>
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-meta">${z.mas}Nueva meta</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">En orden de prioridad</h3></div>
        ${t.map((e,n)=>Qt(e,n,t.length,n===r)).join(``)}
      </div>
    </div>
  `,e.querySelector(`#btn-nueva-meta`).addEventListener(`click`,()=>$t(null)),e.querySelectorAll(`[data-editar-meta]`).forEach(e=>{e.addEventListener(`click`,()=>{$t(t.find(t=>t.id===e.dataset.editarMeta))})}),e.querySelectorAll(`[data-mover]`).forEach(e=>{e.addEventListener(`click`,async()=>{await Kt(e.dataset.mover,e.dataset.direccion),await $()})})}function Qt(e,t,n,r){let i=e.objetivo>0?Math.min(100,e.asignado/e.objetivo*100):0,a=!e.esFondoEmergencia;return`
    <div class="${r?`tarjeta-destacada`:`tarjeta`}">
      <div class="tarjeta__cabecera">
        <span class="eyebrow">${e.esFondoEmergencia?`Prioridad 1 · recomendado`:`Prioridad ${t+1}`}${r?` · llenándose ahora`:``}</span>
        ${e.completado?`<span class="badge badge-verde">Completado</span>`:`<span class="eyebrow">${Math.round(i)}%</span>`}
      </div>
      <p style="font-size: 20px; font-weight: 700; letter-spacing: -0.3px; margin-top: 4px;">${e.nombre}</p>

      <div class="tarjeta__cifras">
        <span class="cifra-media">${w(e.asignado)}</span>
        <span class="texto-tenue">de ${w(e.objetivo)}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${e.completado?``:`es-acento`}" style="width: ${i}%;"></div>
      </div>

      ${e.completado?``:`<p class="tarjeta__nota">
              ${e.mesesEstimados===null?`Configura tu ahorro mensual para estimar una fecha.`:e.mesesEstimados===0?`Ya está financiada.`:`Faltan ${w(e.faltante)} · lo completarías en ${e.mesesEstimados} mes${e.mesesEstimados===1?``:`es`} (${_e(e.fechaEstimada)})`}
            </p>`}

      ${e.fechaObjetivoUsuario?`<p class="tarjeta__nota" style="margin-top: 4px;">
              Tu fecha objetivo: ${_e(e.fechaObjetivoUsuario)}
              ${e.comparacionFecha===`a-tiempo`?` — vas a tiempo ✓`:``}
              ${e.comparacionFecha===`atrasado`?` — al ritmo actual llegarías tarde`:``}
            </p>`:``}

      ${a?`<div style="display:flex; gap:8px; margin-top: 14px;">
              <button class="btn-icono" data-editar-meta="${e.id}" aria-label="Editar meta">${z.editar}</button>
              ${t>0?`<button class="btn-icono" data-mover="${e.id}" data-direccion="arriba" aria-label="Subir prioridad">${z.subir}</button>`:``}
              ${t<n-1?`<button class="btn-icono" data-mover="${e.id}" data-direccion="abajo" aria-label="Bajar prioridad">${z.bajar}</button>`:``}
            </div>`:``}
    </div>
  `}function $t(e){let t=e!==null,n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${t?`Editar meta`:`Nueva meta`}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${z.cerrar}</button>
      </div>

      <form id="form-meta">
        <div class="campo">
          <label>Nombre</label>
          <input type="text" id="campo-nombre" required maxlength="40" value="${t?e.nombre:``}" placeholder="Ej: Laptop para trabajar" />
        </div>

        <div class="campo">
          <label>Precio</label>
          <input type="number" id="campo-precio" required min="0" step="0.01" value="${t?e.precioObjetivo:``}" />
        </div>

        <div class="campo">
          <label>Fecha objetivo (opcional)</label>
          <input type="date" id="campo-fecha" value="${t&&e.fechaObjetivo?e.fechaObjetivo:``}" />
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        ${t?`<button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-meta" style="margin-top: 12px;">Borrar meta</button>`:``}
      </form>
    </div>
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-meta`).addEventListener(`submit`,async r=>{r.preventDefault();let i={nombre:n.querySelector(`#campo-nombre`).value.trim(),precioObjetivo:parseFloat(n.querySelector(`#campo-precio`).value)||0,fechaObjetivo:n.querySelector(`#campo-fecha`).value||null};t?await Wt(e.id,i):await Ut(i),n.remove(),await $()});let r=n.querySelector(`#btn-borrar-meta`);r&&r.addEventListener(`click`,async()=>{window.confirm(`¿Borrar la meta "${e.nombre}"? Esto no se puede deshacer.`)&&(await Gt(e.id),n.remove(),await $())})}async function en(){return(await ke()).find(e=>e.fechaFin!==null)||null}async function tn(e){let[t,n,r]=await Promise.all([k(),E(),en()]),i=[...t.map(e=>({id:e.id,nombre:e.nombre,monto:e.monto})),...n.filter(e=>e.id!==`ahorro`).map(e=>({id:e.id,nombre:e.nombre,monto:e.monto}))],a=await Promise.all(i.map(async t=>{let n=await N(t.id,e.ciclo.fechaInicio,y()),i=r?await N(t.id,r.fechaInicio,r.fechaFin):null,a=T(n-t.monto),o=i===null?null:T(n-i);return{...t,presupuestado:t.monto,real:n,anterior:i,sobregasto:a,delta:o}}));return a.sort((e,t)=>t.sobregasto-e.sobregasto),{filas:a,hayCicloAnterior:r!==null}}function nn(e){let t=e.filter(e=>e.sobregasto>0).sort((e,t)=>t.sobregasto-e.sobregasto);if(t.length===0){let t=T(e.reduce((e,t)=>e+t.presupuestado,0)-e.reduce((e,t)=>e+t.real,0));return t>0?`Vas dentro de todos tus presupuestos. Te quedan ${w(t)} sin gastar este mes — considera pasarlos a tu Ahorro.`:`Vas dentro de todos tus presupuestos este mes. Sigue así.`}let n=t[0];return t.length===1?`Tu único sobregasto este mes es en ${n.nombre}: te pasaste por ${w(n.sobregasto)}. Revisa esa categoría la próxima semana.`:`Donde más te pasaste este mes es en ${n.nombre} (${w(n.sobregasto)} de más), seguido de ${t[1].nombre} (${w(t[1].sobregasto)} de más). Empieza por ahí.`}function rn(e,t){let n=e.filter(e=>e.monto<t),r=T(n.reduce((e,t)=>e+t.monto,0)),i=T(r*12);return{cantidad:n.length,totalMes:r,proyeccionAnual:i}}var Y=`mes`,an=()=>K({icono:`historial`,etiqueta:`Historial de gastos`,href:`#/historial`});async function on(e){let t=await L();if(!t){e.innerHTML=`
      <div class="pantalla">
        <header class="hero">
          ${G({titulo:`Resumen`,derecha:an()})}
          <p class="estado" style="margin-top: 24px;">Modo seguimiento</p>
          <p class="hero__sub" style="margin: 8px 2px 0;">
            Confirma tu primer día de cobro desde "Hoy" para empezar a ver tu resumen semanal y mensual.
          </p>
          <div class="hero__acciones">
            <a class="btn-relieve" href="#/historial">Ver historial completo</a>
          </div>
        </header>
      </div>
    `;return}let n=Y===`semana`?await sn(t):await cn(t);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Resumen`,derecha:an()})}
        <div class="segmentado">
          <button data-vista="semana" class="${Y===`semana`?`activo`:``}">Esta semana</button>
          <button data-vista="mes" class="${Y===`mes`?`activo`:``}">Este mes</button>
        </div>
        ${q({etiqueta:n.etiqueta,monto:n.gastado,secundario:{icono:`billetera`,etiqueta:`Presupuestado`,valor:w(n.presupuestado)}})}
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">${n.presupuestado-n.gastado>=0?`Te queda`:`Te pasaste por`}</p>
            <p class="cuadro__valor">${w(Math.abs(n.presupuestado-n.gastado))}</p>
          </div>
          <div class="cuadro">
            <p class="cuadro__etiqueta">Semana del ciclo</p>
            <p class="cuadro__valor">${t.semanaActual.numero} de ${t.semanas.length}</p>
          </div>
        </div>
      </header>

      <div class="cuerpo">${n.html}</div>
    </div>
  `,e.querySelectorAll(`[data-vista]`).forEach(t=>{t.addEventListener(`click`,async()=>{Y!==t.dataset.vista&&(Y=t.dataset.vista,await on(e))})})}async function sn(e){let t=await $e(),n=e=>e.gastado-e.presupuesto,r=[...t.conSemaforo].sort((e,t)=>n(t)-n(e));return{etiqueta:`Gastado en la semana ${e.semanaActual.numero}`,gastado:r.reduce((e,t)=>e+t.gastado,0),presupuestado:r.reduce((e,t)=>e+t.presupuesto,0),html:`
      <div class="seccion">
        <h3 class="seccion__titulo">Por categoría</h3>
      </div>
      ${r.map(e=>ln(e.id,e.nombre,e.presupuesto,e.gastado)).join(``)}
    `}}async function cn(e){let[{filas:t,hayCicloAnterior:n},r,i]=await Promise.all([tn(e),O(),M({desde:e.ciclo.fechaInicio,hasta:y()})]),a=nn(t),o=rn(i,r.umbralHormiga),s=r.ultimaRevisionSuscripcionesCicloId!==e.ciclo.id;return{etiqueta:`Gastado este mes`,gastado:t.reduce((e,t)=>e+t.real,0),presupuestado:t.reduce((e,t)=>e+t.presupuestado,0),html:`
      <div class="tarjeta-destacada">
        <p class="eyebrow">Tu consejo de este mes</p>
        <p style="margin-top: 6px; font-size: 15px;">${a}</p>
      </div>

      <div class="seccion">
        <h3 class="seccion__titulo">Por categoría</h3>
        <span class="texto-tenue" style="font-size: 13px;">mayor sobregasto primero</span>
      </div>
      ${t.map(e=>ln(e.id,e.nombre,e.presupuestado,e.real)).join(``)}

      ${n?un(t):``}

      ${fn(o,r.umbralHormiga)}

      <div class="pila" style="margin-top: 24px;">
        <a href="#/historial" class="btn btn-secundario btn-bloque">Ver historial completo</a>
        <a href="#/suscripciones" class="btn ${s?`btn-principal`:`btn-secundario`} btn-bloque">
          Revisar mis suscripciones${s?` · pendiente`:``}
        </a>
      </div>
    `}}function ln(e,t,n,r){let i=n>0?r/n:+(r>0),a=i>=.9?`es-rojo`:i>=.75?`es-amarillo`:`es-identidad`,o=Math.min(100,i*100);return`
    <div class="tarjeta" style="--color-identidad: ${B(e)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${t}</span>
        <span style="font-size: 14px; font-variant-numeric: tabular-nums;">
          ${w(r)} <span class="texto-tenue">/ ${w(n)}</span>
        </span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${a}" style="width: ${o}%;"></div>
      </div>
    </div>
  `}function un(e){let t=e.filter(e=>e.anterior!==null);return t.length===0?``:`
    <div class="seccion"><h3 class="seccion__titulo">Vs. mes anterior</h3></div>
    <div class="dumbbell-leyenda">
      <span><span class="punto punto--anterior"></span>Mes anterior</span>
      <span><span class="punto punto--actual"></span>Este mes</span>
    </div>
    ${t.map(dn).join(``)}
  `}function dn(e){let t=Math.max(e.anterior,e.real,1)*1.15,n=e.anterior/t*100,r=e.real/t*100,i=Math.min(n,r),a=Math.abs(r-n),o=e.real>e.anterior,s=o?`var(--color-rojo)`:`var(--color-verde)`,c=e.delta>0?`+`:e.delta<0?`−`:``;return`
    <div class="tarjeta" style="--color-identidad: ${B(e.id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${e.nombre}</span>
        <span class="badge ${o?`badge-rojo`:`badge-verde`} badge-sin-punto">
          ${c}${w(Math.abs(e.delta))}
        </span>
      </div>
      <div class="dumbbell-track">
        <div class="dumbbell-linea" style="left:${i}%; width:${a}%; background:${s};"></div>
        <div class="dumbbell-punto dumbbell-punto--anterior" style="left:${n}%;"></div>
        <div class="dumbbell-punto dumbbell-punto--actual" style="left:${r}%;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top: 6px; font-size: 12px;" class="texto-tenue">
        <span>${w(e.anterior)}</span>
        <span>${w(e.real)}</span>
      </div>
    </div>
  `}function fn(e,t){return e.cantidad===0?``:`
    <div class="seccion"><h3 class="seccion__titulo">Gastos hormiga</h3></div>
    <div class="alerta alerta-amarilla">
      <p class="alerta__titulo">Menores a ${w(t)}</p>
      <p>
        Llevas ${e.cantidad} gasto${e.cantidad===1?``:`s`} pequeño${e.cantidad===1?``:`s`} este mes
        = ${w(e.totalMes)}. Al año, eso son ${w(e.proyeccionAnual)}.
      </p>
    </div>
  `}var X={busqueda:``,origenId:``,desde:``,hasta:``};async function Z(e){let[t,n,r]=await Promise.all([M(),k(),E()]),i=[...n.map(e=>({...e,_origenTipo:`categoria`})),...r.map(e=>({...e,_origenTipo:`bolsillo`}))],a=new Map(i.map(e=>[e.id,e.nombre])),o=t.filter(e=>{let t=a.get(e.origenId)||``,n=!X.busqueda||e.nota.toLowerCase().includes(X.busqueda.toLowerCase())||t.toLowerCase().includes(X.busqueda.toLowerCase()),r=!X.origenId||e.origenId===X.origenId,i=!X.desde||e.fecha>=X.desde,o=!X.hasta||e.fecha<=X.hasta;return n&&r&&i&&o}),s=o.reduce((e,t)=>e+t.monto,0),c=X.busqueda||X.origenId||X.desde||X.hasta,l=document.activeElement?.id===`input-busqueda`;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Historial`,izquierda:K({icono:`atras`,etiqueta:`Volver`,id:`btn-volver`,extraClase:`circulo--volver`})})}
        ${q({etiqueta:c?`Total filtrado`:`Total registrado`,monto:s,secundario:{icono:`historial`,etiqueta:`Cantidad`,valor:`${o.length} gasto${o.length===1?``:`s`}`}})}
      </header>

      <div class="cuerpo">
        <div class="campo">
          <input type="text" id="input-busqueda" placeholder="Buscar por nota o categoría" value="${X.busqueda}" />
        </div>

        <div class="campo">
          <select id="select-origen">
            <option value="">Todas las categorías y bolsillos</option>
            ${i.map(e=>`<option value="${e.id}" ${X.origenId===e.id?`selected`:``}>${e.nombre}</option>`).join(``)}
          </select>
        </div>

        <div style="display:flex; gap:8px;">
          <div class="campo" style="flex:1; min-width:0;">
            <label>Desde</label>
            <input type="date" id="input-desde" value="${X.desde}" />
          </div>
          <div class="campo" style="flex:1; min-width:0;">
            <label>Hasta</label>
            <input type="date" id="input-hasta" value="${X.hasta}" />
          </div>
        </div>

        <div class="seccion">
          <h3 class="seccion__titulo">Movimientos</h3>
          <span class="texto-tenue" style="font-size: 13px;">Toca uno para editarlo</span>
        </div>
        ${(o.length?`<div class="lista">${o.map(e=>bt(e,a.get(e.origenId))).join(``)}</div>`:``)||`<div class="tarjeta texto-tenue">No hay gastos con estos filtros.</div>`}
      </div>
    </div>
  `;let u=e.querySelector(`#input-busqueda`);l&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length)),e.querySelector(`#btn-volver`).addEventListener(`click`,()=>{window.history.length>1?window.history.back():window.location.hash=``}),u.addEventListener(`input`,t=>{X.busqueda=t.target.value,Z(e)}),e.querySelector(`#select-origen`).addEventListener(`change`,t=>{X.origenId=t.target.value,Z(e)}),e.querySelector(`#input-desde`).addEventListener(`change`,t=>{X.desde=t.target.value,Z(e)}),e.querySelector(`#input-hasta`).addEventListener(`change`,t=>{X.hasta=t.target.value,Z(e)}),e.querySelectorAll(`[data-editar-transaccion]`).forEach(e=>{e.addEventListener(`click`,()=>{pn(t.find(t=>t.id===e.dataset.editarTransaccion),i)})})}function pn(e,t){let n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Editar gasto</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${z.cerrar}</button>
      </div>

      <form id="form-transaccion">
        <div class="campo">
          <label>Monto</label>
          <input type="number" id="campo-monto" required min="0.01" step="0.01" value="${e.monto}" />
        </div>

        <div class="campo">
          <label>Categoría / bolsillo</label>
          <select id="campo-origen">
            ${t.map(t=>`<option value="${t.id}" ${t.id===e.origenId?`selected`:``}>${t.nombre}</option>`).join(``)}
          </select>
        </div>

        <div class="campo">
          <label>Fecha</label>
          <input type="date" id="campo-fecha" required max="${y()}" value="${e.fecha}" />
        </div>

        <div class="campo">
          <label>Nota</label>
          <input type="text" id="campo-nota" maxlength="80" value="${e.nota||``}" />
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        <button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-transaccion" style="margin-top: 12px;">Borrar gasto</button>
      </form>
    </div>
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-transaccion`).addEventListener(`submit`,async r=>{r.preventDefault();let i=t.find(e=>e.id===n.querySelector(`#campo-origen`).value);(i.id!==`ahorro`||e.origenId===`ahorro`||await V({titulo:`Estás por tocar tu Ahorro`,mensaje:`Vas a mover este gasto para que salga de tu Ahorro. ¿Seguro?`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, mover a Ahorro`,textoCancelar:`Mejor no`}))&&(await Ie(e.id,{monto:parseFloat(n.querySelector(`#campo-monto`).value)||0,fecha:n.querySelector(`#campo-fecha`).value,nota:n.querySelector(`#campo-nota`).value.trim(),origenId:i.id,origenTipo:i._origenTipo}),n.remove(),await $())}),n.querySelector(`#btn-borrar-transaccion`).addEventListener(`click`,async()=>{window.confirm(`¿Borrar este gasto? Esto no se puede deshacer.`)&&(await Le(e.id),n.remove(),await $())})}async function mn(e){let[t,,n]=await Promise.all([k(),O(),L()]),r=t.filter(e=>e.tipo===`fija`),i=r.reduce((e,t)=>e+t.monto,0);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Suscripciones`,izquierda:vt(`#/resumen`)})}
        ${q({icono:`repetir`,etiqueta:`Pagas en fijos cada mes`,monto:i})}
        <p class="hero__sub" style="margin: 12px 4px 0; font-size: 14px;">
          ¿Lo usaste este mes? ¿Te ayuda a ganar dinero o a mejorar? Si no, bórralo de una vez.
        </p>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">Tus gastos fijos</h3></div>
        ${r.map(hn).join(``)||`<div class="tarjeta texto-tenue">No tienes categorías fijas todavía.</div>`}

        <button class="btn btn-principal btn-grande btn-bloque" id="btn-terminar-revision" style="margin-top: 24px;">
          Ya revisé todo esto
        </button>
      </div>
    </div>
  `,e.querySelectorAll(`[data-borrar-suscripcion]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.borrarSuscripcion,n=r.find(e=>e.id===t);window.confirm(`¿Borrar "${n.nombre}"? Esto cancela el seguimiento de este gasto fijo en la app.`)&&(await Pe(t),e.closest(`.tarjeta`).remove())})}),e.querySelector(`#btn-terminar-revision`).addEventListener(`click`,async()=>{n&&await je({ultimaRevisionSuscripcionesCicloId:n.ciclo.id}),window.location.hash=`#/resumen`})}function hn(e){return`
    <div class="tarjeta" style="--color-identidad: ${B(e.id)};">
      <div class="movimiento" style="padding: 0;">
        <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
        <div class="movimiento__texto">
          <p class="movimiento__titulo">${e.nombre}</p>
          <p class="movimiento__detalle">¿La sigues usando y te conviene?</p>
        </div>
        <span class="movimiento__monto">${w(e.monto)}</span>
      </div>
      <button class="btn btn-peligro btn-chico btn-bloque" data-borrar-suscripcion="${e.id}" style="margin-top: 12px;">
        No, cancelar / borrar esta
      </button>
    </div>
  `}var Q=[`configuracion`,`categorias`,`bolsillos`,`transacciones`,`ciclos`,`cierresSemana`,`metas`],gn=1;async function _n(){let e=await _(),t={};for(let n of Q)t[n]=await e.getAll(n);return{version:gn,generadoEn:new Date().toISOString(),app:`finanzas-personales`,datos:t}}async function vn(e){if(!e||typeof e!=`object`||!e.datos)throw Error(`El archivo no tiene el formato de un respaldo válido`);let t=(await _()).transaction(Q,`readwrite`);for(let n of Q){let r=t.objectStore(n);await r.clear();let i=e.datos[n]||[];for(let e of i)await r.put(e)}await t.done}function yn(e,t,n){let r=new Blob([e],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(i)}async function bn(){let e=await _n(),t=new Date().toISOString().slice(0,10);yn(JSON.stringify(e,null,2),`respaldo-finanzas-${t}.json`,`application/json`)}function xn(e){let t=String(e??``);return t.includes(`,`)||t.includes(`"`)||t.includes(`
`)?`"${t.replace(/"/g,`""`)}"`:t}async function Sn(){let[e,t,n]=await Promise.all([M(),k(),E()]),r=new Map([...t,...n].map(e=>[e.id,e.nombre]));yn(`﻿`+[[`Fecha`,`Categoria`,`Monto`,`Nota`],...e.map(e=>[_e(e.fecha),r.get(e.origenId)||`Categoría eliminada`,w(e.monto),e.nota||``])].map(e=>e.map(xn).join(`,`)).join(`\r
`),`historial-finanzas-${new Date().toISOString().slice(0,10)}.csv`,`text/csv;charset=utf-8`)}function Cn(e){let t=document.getElementById(`aviso-flotante`);t&&t.remove();let n=document.createElement(`div`);n.id=`aviso-flotante`,n.className=`aviso-flotante`,n.textContent=e,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add(`visible`)),setTimeout(()=>{n.classList.remove(`visible`),setTimeout(()=>n.remove(),250)},1800)}async function wn(e){let[t,n,r,i]=await Promise.all([O(),E(),A(),Oe()]),a=r+n.reduce((e,t)=>e+t.monto,0),o=t.ingresoMensual-a;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${G({titulo:`Ajustes`})}
        ${q({icono:`billetera`,etiqueta:`Ingreso mensual`,monto:t.ingresoMensual,secundario:{icono:`calendario`,etiqueta:`Día de cobro`,valor:`Alrededor del ${t.diaCobroEsperado}`}})}
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">Repartido</p>
            <p class="cuadro__valor">${w(a)}</p>
          </div>
          <div class="cuadro" style="${o<0?`border-color: var(--color-rojo);`:``}">
            <p class="cuadro__etiqueta">${o<0?`Te pasaste por`:`Sin asignar`}</p>
            <p class="cuadro__valor">${w(Math.abs(o))}</p>
          </div>
        </div>
      </header>

      <div class="cuerpo">
        <form id="form-ajustes">
          <div class="seccion"><h3 class="seccion__titulo">Ingreso y cobro</h3></div>
          <div class="campo">
            <label>Ingreso mensual</label>
            <input type="number" id="campo-ingreso" min="0" step="0.01" value="${t.ingresoMensual}" />
          </div>
          <div class="campo">
            <label>Día de cobro esperado (1-31)</label>
            <input type="number" id="campo-dia-cobro" min="1" max="31" value="${t.diaCobroEsperado}" />
          </div>

          <div class="seccion"><h3 class="seccion__titulo">Reparto: págate primero</h3></div>
          <div class="tarjeta" style="margin-bottom: 16px;">
            <div class="tarjeta__cabecera">
              <span>Esenciales <span class="texto-tenue">(tus categorías)</span></span>
              <span style="font-variant-numeric: tabular-nums;">${w(r)}</span>
            </div>
          </div>

          ${n.map(e=>`
                <div class="campo">
                  <label>${e.nombre}</label>
                  <input type="number" min="0" step="0.01" data-bolsillo="${e.id}" value="${e.monto}" />
                </div>
              `).join(``)}

          <div class="${o<0?`alerta alerta-roja`:`tarjeta`}">
            <div class="tarjeta__cabecera">
              <span>${o<0?`Te pasaste del ingreso por`:`Sin asignar`}</span>
              <span style="font-variant-numeric: tabular-nums;">${w(Math.abs(o))}</span>
            </div>
          </div>

          <div class="seccion"><h3 class="seccion__titulo">Gastos hormiga</h3></div>
          <div class="campo">
            <label>Considerar "gasto hormiga" si es menor a</label>
            <input type="number" id="campo-umbral-hormiga" min="0" step="0.01" value="${t.umbralHormiga}" />
          </div>

          <button type="submit" class="btn btn-principal btn-grande btn-bloque" style="margin-top: 8px;">
            Guardar cambios
          </button>
        </form>

        ${i?``:`
              <div class="seccion"><h3 class="seccion__titulo">Ciclo de pago</h3></div>
              <button class="btn btn-secundario btn-bloque" id="btn-confirmar-nuevo-cobro" style="white-space: normal; height: auto; min-height: 48px; padding: 12px 20px;">
                ¿Te pagaron antes de lo esperado? Confirmar nuevo cobro
              </button>
            `}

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
  `;let s=e.querySelector(`#btn-confirmar-nuevo-cobro`);s&&s.addEventListener(`click`,()=>at()),e.querySelector(`#btn-descargar-respaldo`).addEventListener(`click`,()=>bn()),e.querySelector(`#btn-exportar-csv`).addEventListener(`click`,()=>Sn()),e.querySelector(`#btn-reiniciar-todo`).addEventListener(`click`,async()=>{await V({titulo:`Vas a borrar TODO`,mensaje:`Se borran todos tus gastos, ciclos, metas y bolsillos acumulados. Las categorías vuelven a los valores de ejemplo. Esto no se puede deshacer.`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, quiero borrar todo`,textoCancelar:`Cancelar`})&&await V({titulo:`¿Estás totalmente seguro?`,mensaje:`Última confirmación: no hay forma de recuperar estos datos después, salvo que tengas un respaldo descargado.`,claseAlerta:`alerta-roja`,textoConfirmar:`Borrar todo definitivamente`,textoCancelar:`Mejor no`})&&(await Ce(),window.location.hash=``,window.location.reload())});let c=e.querySelector(`#input-restaurar`);e.querySelector(`#btn-restaurar-respaldo`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files[0];if(!e)return;let t=await V({titulo:`Vas a reemplazar todos tus datos`,mensaje:`Se borrará todo lo que tienes ahora en la app y se reemplazará por lo que hay en "${e.name}". Esto no se puede deshacer.`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, restaurar este respaldo`,textoCancelar:`Cancelar`});if(c.value=``,t)try{let t=await e.text();await vn(JSON.parse(t)),alert(`Respaldo restaurado. La app se va a recargar.`),window.location.hash=``,window.location.reload()}catch(e){alert(`No se pudo restaurar el respaldo: ${e.message}`)}}),e.querySelector(`#form-ajustes`).addEventListener(`submit`,async t=>{t.preventDefault(),await je({ingresoMensual:parseFloat(e.querySelector(`#campo-ingreso`).value)||0,diaCobroEsperado:parseInt(e.querySelector(`#campo-dia-cobro`).value,10)||1,umbralHormiga:parseFloat(e.querySelector(`#campo-umbral-hormiga`).value)||0});let n=e.querySelectorAll(`[data-bolsillo]`);for(let e of n)await Ee(e.dataset.bolsillo,parseFloat(e.value)||0);await $(),Cn(`Cambios guardados`)})}var Tn=[{id:`hoy`,href:`#`,icono:`inicio`,etiqueta:`Hoy`},{id:`categorias`,href:`#/categorias`,icono:`categorias`,etiqueta:`Categorías`},{id:`metas`,href:`#/metas`,icono:`metas`,etiqueta:`Metas`},{id:`resumen`,href:`#/resumen`,icono:`resumen`,etiqueta:`Resumen`},{id:`ajustes`,href:`#/ajustes`,icono:`ajustes`,etiqueta:`Ajustes`}];function En(e){let t=document.getElementById(`nav-inferior`);t&&(t.innerHTML=Tn.map(t=>`
      <a
        class="nav-inferior__item ${t.id===e?`activo`:``}"
        href="${t.href}"
        aria-label="${t.etiqueta}"
        ${t.id===e?`aria-current="page"`:``}
      >${z[t.icono]}</a>
    `).join(``))}var Dn={"":{render:St,id:`hoy`},"#/categorias":{render:zt,id:`categorias`},"#/metas":{render:Zt,id:`metas`},"#/resumen":{render:on,id:`resumen`},"#/historial":{render:Z,id:`resumen`},"#/suscripciones":{render:mn,id:`resumen`},"#/ajustes":{render:wn,id:`ajustes`}},On;function kn(){return Dn[window.location.hash]||Dn[``]}async function An(){let e=kn();En(e.id),await e.render(On)}async function $(){await An()}function jn(e){On=e,window.addEventListener(`hashchange`,An),An()}function Mn(){let e=e=>e.preventDefault();document.addEventListener(`gesturestart`,e),document.addEventListener(`gesturechange`,e),document.addEventListener(`gestureend`,e)}async function Nn(){Mn(),await Se();let e=document.getElementById(`app`);e.innerHTML=`
    <main id="vista"></main>
    <div class="barra-inferior">
      <nav id="nav-inferior" class="nav-inferior"></nav>
      <button id="fab-registro" class="fab-registro" aria-label="Registrar gasto">${z.mas}</button>
    </div>
  `,document.getElementById(`fab-registro`).addEventListener(`click`,ut),jn(document.getElementById(`vista`))}Nn();