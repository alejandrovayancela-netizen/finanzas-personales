(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t)=>t.some(t=>e instanceof t),t,n;function r(){return t||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function i(){return n||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var a=new WeakMap,o=new WeakMap,s=new WeakMap;function c(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(f(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return s.set(t,e),t}function l(e){if(a.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});a.set(e,t)}var u={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return a.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return f(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function d(e){u=e(u)}function ee(e){return i().includes(e)?function(...t){return e.apply(p(this),t),f(this.request)}:function(...t){return f(e.apply(p(this),t))}}function te(t){return typeof t==`function`?ee(t):(t instanceof IDBTransaction&&l(t),e(t,r())?new Proxy(t,u):t)}function f(e){if(e instanceof IDBRequest)return c(e);if(o.has(e))return o.get(e);let t=te(e);return t!==e&&(o.set(e,t),s.set(t,e)),t}var p=e=>s.get(e);function ne(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=f(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(f(o.result),e.oldVersion,e.newVersion,f(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var re=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],ie=[`put`,`add`,`delete`,`clear`],m=new Map;function ae(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(m.get(t))return m.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=ie.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||re.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return m.set(t,a),a}d(e=>({...e,get:(t,n,r)=>ae(t,n)||e.get(t,n,r),has:(t,n)=>!!ae(t,n)||e.has(t,n)}));var oe=[`continue`,`continuePrimaryKey`,`advance`],se={},h=new WeakMap,ce=new WeakMap,le={get(e,t){if(!oe.includes(t))return e[t];let n=se[t];return n||=se[t]=function(...e){h.set(this,ce.get(this)[t](...e))},n}};async function*ue(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,le);for(ce.set(n,t),s.set(n,p(t));t;)yield n,t=await(h.get(n)||t.continue()),h.delete(n)}function de(t,n){return n===Symbol.asyncIterator&&e(t,[IDBIndex,IDBObjectStore,IDBCursor])||n===`iterate`&&e(t,[IDBIndex,IDBObjectStore])}d(e=>({...e,get(t,n,r){return de(t,n)?ue:e.get(t,n,r)},has(t,n){return de(t,n)||e.has(t,n)}}));var fe=`finanzas-personales`,pe=3,me;function g(){return me||=ne(fe,pe,{upgrade(e){if(e.objectStoreNames.contains(`configuracion`)||e.createObjectStore(`configuracion`,{keyPath:`id`}),e.objectStoreNames.contains(`categorias`)||e.createObjectStore(`categorias`,{keyPath:`id`}),e.objectStoreNames.contains(`bolsillos`)||e.createObjectStore(`bolsillos`,{keyPath:`id`}),!e.objectStoreNames.contains(`transacciones`)){let t=e.createObjectStore(`transacciones`,{keyPath:`id`});t.createIndex(`porFecha`,`fecha`),t.createIndex(`porOrigen`,`origenId`)}e.objectStoreNames.contains(`ciclos`)||e.createObjectStore(`ciclos`,{keyPath:`id`}),e.objectStoreNames.contains(`cierresSemana`)||e.createObjectStore(`cierresSemana`,{keyPath:`id`}),e.objectStoreNames.contains(`metas`)||e.createObjectStore(`metas`,{keyPath:`id`})}}),me}function _(){if(typeof crypto<`u`&&typeof crypto.randomUUID==`function`)return crypto.randomUUID();let e=new Uint8Array(16);if(typeof crypto<`u`&&typeof crypto.getRandomValues==`function`)crypto.getRandomValues(e);else for(let t=0;t<e.length;t++)e[t]=Math.floor(Math.random()*256);e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}var he=[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sep`,`oct`,`nov`,`dic`];function v(){return y(new Date)}function y(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function b(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function x(e,t){let n=b(e),r=b(t);return Math.round((r.getTime()-n.getTime())/864e5)}function S(e,t){let n=b(e);return n.setDate(n.getDate()+t),y(n)}function ge(e,t){let n=b(e),r=n.getDate();return n.setMonth(n.getMonth()+t),n.getDate()!==r&&n.setDate(0),y(n)}function _e(e){let t=b(e);return`${t.getDate()} ${he[t.getMonth()]}`}function ve(e){let t=b(e);return`${String(t.getDate()).padStart(2,`0`)}/${String(t.getMonth()+1).padStart(2,`0`)}/${t.getFullYear()}`}var ye=[{nombre:`Internet`,monto:25,tipo:`fija`},{nombre:`Suscripción Claude`,monto:20,tipo:`fija`},{nombre:`Pasajes / transporte`,monto:20,tipo:`variable`},{nombre:`Comida`,monto:150,tipo:`variable`},{nombre:`Almuerzos en el trabajo`,monto:60,tipo:`variable`}],be=[{id:`ahorro`,nombre:`Ahorro`,monto:200,acumula:!0,saldoAcumulado:0},{id:`imprevistos`,nombre:`Imprevistos`,monto:60,acumula:!0,saldoAcumulado:0},{id:`gustos`,nombre:`Gustos`,monto:50,acumula:!1,saldoAcumulado:0},{id:`reserva`,nombre:`Reserva`,monto:15,acumula:!0,saldoAcumulado:0}],xe=[`configuracion`,`categorias`,`bolsillos`,`transacciones`,`ciclos`,`cierresSemana`,`metas`];async function Se(e){let t=e.transaction([`configuracion`,`categorias`,`bolsillos`],`readwrite`);await t.objectStore(`configuracion`).put({id:`principal`,ingresoMensual:600,diaCobroEsperado:12,umbralHormiga:5,fechaPrimerUso:v()});for(let e of ye)await t.objectStore(`categorias`).put({id:_(),...e});for(let e of be)await t.objectStore(`bolsillos`).put(e);await t.done}async function Ce(){let e=await g();await e.get(`configuracion`,`principal`)||await Se(e)}async function we(){let e=await g(),t=e.transaction(xe,`readwrite`);for(let e of xe)await t.objectStore(e).clear();await t.done,await Se(e)}function C(e){let t=Number.isFinite(e)?e:0,n=t.toFixed(2).split(`.`),r=n[0].replace(`-`,``),i=n[1],a=r.replace(/\B(?=(\d{3})+(?!\d))/g,`.`);return`${t<0?`-`:``}$${a},${i}`}function w(e){return Math.round((e+2**-52)*100)/100}var Te=[`ahorro`,`imprevistos`,`gustos`,`reserva`];async function T(){return(await(await g()).getAll(`bolsillos`)).sort((e,t)=>Te.indexOf(e.id)-Te.indexOf(t.id))}async function Ee(e){return(await g()).get(`bolsillos`,e)}async function De(e,t){let n=await g(),r=await n.get(`bolsillos`,e);if(!r)throw Error(`El bolsillo no existe`);let i={...r,monto:t};return await n.put(`bolsillos`,i),i}async function Oe(e,t){let n=await g(),r=await n.get(`bolsillos`,e);if(!r)throw Error(`El bolsillo no existe`);let i={...r,saldoAcumulado:w(r.saldoAcumulado+t)};return await n.put(`bolsillos`,i),i}async function E(){return(await(await g()).getAll(`ciclos`)).find(e=>e.fechaFin===null)||null}async function ke(){return await E()===null}async function Ae(){return(await(await g()).getAll(`ciclos`)).sort((e,t)=>e.fechaInicio<t.fechaInicio?1:-1)}async function je(e){let t=await g(),n=await E();if(n){let r=S(e,-1);await t.put(`ciclos`,{...n,fechaFin:r})}let r={id:_(),fechaInicio:e,fechaFin:null};await t.put(`ciclos`,r);let i=await T();for(let e of i)e.acumula&&await Oe(e.id,e.monto);return r}async function D(){return(await g()).get(`configuracion`,`principal`)}async function Me(e){let t=await g(),n={...await t.get(`configuracion`,`principal`),...e};return await t.put(`configuracion`,n),n}async function O(){return(await(await g()).getAll(`categorias`)).sort((e,t)=>e.nombre.localeCompare(t.nombre,`es`))}async function Ne(e){let t=await g(),n={id:_(),...e};return await t.put(`categorias`,n),n}async function Pe(e,t){let n=await g(),r=await n.get(`categorias`,e);if(!r)throw Error(`La categoría no existe`);let i={...r,...t};return await n.put(`categorias`,i),i}async function Fe(e){await(await g()).delete(`categorias`,e)}async function k(){return(await O()).reduce((e,t)=>e+t.monto,0)}async function A(e,t){if(!e||e.origenTipo!==`bolsillo`)return;let n=await Ee(e.origenId);n&&n.acumula&&await Oe(n.id,t*e.monto)}async function Ie(e){if(!e.origenTipo||!e.origenId)throw Error(`Toda transacción necesita un origen (categoría o bolsillo)`);if(!(e.monto>0))throw Error(`El monto debe ser mayor a cero`);if(e.origenTipo===`bolsillo`&&e.origenId===`ahorro`&&!e.confirmoRetiroAhorro)throw Error(`Un retiro de Ahorro necesita confirmación explícita`);let t={id:_(),fecha:e.fecha||v(),monto:w(e.monto),nota:e.nota||``,origenTipo:e.origenTipo,origenId:e.origenId,creadoEn:Date.now()};return await(await g()).put(`transacciones`,t),await A(t,-1),t}async function Le(e,t){let n=await g(),r=await n.get(`transacciones`,e);if(!r)throw Error(`La transacción no existe`);let i={...r,...t};return t.monto!==void 0&&(i.monto=w(t.monto)),await A(r,1),await n.put(`transacciones`,i),await A(i,-1),i}async function Re(e){let t=await g(),n=await t.get(`transacciones`,e);await t.delete(`transacciones`,e),await A(n,1)}async function j(e={}){let t=await(await g()).getAll(`transacciones`);return e.desde&&(t=t.filter(t=>t.fecha>=e.desde)),e.hasta&&(t=t.filter(t=>t.fecha<=e.hasta)),e.origenId&&(t=t.filter(t=>t.origenId===e.origenId)),t.sort((e,t)=>e.fecha===t.fecha?t.creadoEn-e.creadoEn:e.fecha<t.fecha?1:-1)}async function M(e,t,n){return w((await j({origenId:e,desde:t,hasta:n})).reduce((e,t)=>e+t.monto,0))}async function ze(){let e=await E();return e?{inicio:e.fechaInicio,fin:v(),enModoSeguimiento:!1,ciclo:e}:{inicio:(await D()).fechaPrimerUso,fin:v(),enModoSeguimiento:!0,ciclo:null}}async function Be(){let{inicio:e,fin:t,enModoSeguimiento:n}=await ze(),[r,i,a]=await Promise.all([O(),T(),j({desde:e,hasta:t})]),o=e=>w(a.filter(t=>t.origenId===e).reduce((e,t)=>e+t.monto,0));return{categorias:r.map(e=>({tipo:`categoria`,id:e.id,nombre:e.nombre,monto:e.monto,tipoGasto:e.tipo,gastado:o(e.id)})),bolsillos:i.map(e=>({tipo:`bolsillo`,id:e.id,nombre:e.nombre,monto:e.monto,acumula:e.acumula,saldoAcumulado:e.saldoAcumulado,gastado:o(e.id)})),inicio:e,fin:t,enModoSeguimiento:n}}function Ve(e,t,n){return`${e}__${t}__${n}`}async function He(e,t,n){return(await g()).get(`cierresSemana`,Ve(e,t,n))}async function Ue(e){let t=await g(),n={id:Ve(e.cicloId,e.origenId,e.semanaNumero),...e};return await t.put(`cierresSemana`,n),n}async function We(e,t,n){let r=await He(e,t,n);return r&&r.decision===`siguienteSemana`?r.sobrante:0}function Ge(e){return S(ge(e,1),-1)}function Ke(e,t){let n=x(e,t)+1,r=Math.max(1,Math.ceil(n/7)),i=[];for(let n=0;n<r;n++){let r=S(e,n*7),a=S(r,6),o=a>t?t:a,s=x(r,o)+1;i.push({numero:n+1,inicio:r,fin:o,dias:s})}return i}function qe(e,t){return e.find(e=>t>=e.inicio&&t<=e.fin)||(t<e[0].inicio?e[0]:e[e.length-1])}function Je(e,t,n){return n<=0?0:w(e*t.dias/n)}var Ye=90,Xe=75,Ze=20;function N({presupuesto:e,gastado:t,diasTranscurridos:n,diasTotales:r}){let i=w(e-t),a=Math.max(r-n,0);if(e<=0)return{estado:t>0?`pasado`:`verde`,restante:i,diasRestantes:a,montoPorDia:i,porcentajeGastado:t>0?100:0,porcentajeTiempo:0};let o=t/e*100,s=r>0?n/r*100:100,c=a>0?w(i/a):i,l;return l=t>=e?`pasado`:o>=Ye?`rojo`:o>=Xe||o-s>Ze?`amarillo`:`verde`,{estado:l,restante:i,diasRestantes:a,montoPorDia:c,porcentajeGastado:o,porcentajeTiempo:s}}function Qe(e,t){let{estado:n,restante:r,diasRestantes:i,montoPorDia:a}=t,o=`${i} día${i===1?``:`s`}`;return n===`pasado`?`Te excediste en ${e} por ${C(Math.abs(r))}. Puedes cubrirlo con Gustos, Reserva o Imprevistos — nunca con tu Ahorro sin confirmarlo antes.`:n===`rojo`?`Cuidado con ${e}: te quedan ${C(r)} para ${o} (~${C(a)}/día). Frena el resto del período.`:n===`amarillo`?`Vas rápido en ${e}: te quedan ${C(r)} para ${o} (~${C(a)}/día).`:`Vas bien en ${e}: te quedan ${C(r)} para ${o}.`}var P=`gustos`;async function F(){let e=await E();if(!e)return null;let t=v(),n=e.fechaFin||Ge(e.fechaInicio),r=x(e.fechaInicio,n)+1,i=Ke(e.fechaInicio,n);return{ciclo:e,fechaFin:n,totalDias:r,semanas:i,semanaActual:qe(i,t),hoy:t}}async function $e(e,t){let{ciclo:n,totalDias:r,semanaActual:i}=t,[a,o]=await Promise.all([M(e.id,i.inicio,i.fin),i.numero>1?We(n.id,e.id,i.numero-1):Promise.resolve(0)]),s=w(Je(e.monto,i,r)+o),c=N({presupuesto:s,gastado:a,diasTranscurridos:Math.min(Math.max(x(i.inicio,t.hoy)+1,0),i.dias),diasTotales:i.dias});return{...c,presupuesto:s,gastado:a,mensaje:Qe(e.nombre,c)}}async function et(e,t){let{ciclo:n,totalDias:r,hoy:i}=t,a=await M(e.id,n.fechaInicio,i),o=Math.min(Math.max(x(n.fechaInicio,i)+1,0),r),s=N({presupuesto:e.monto,gastado:a,diasTranscurridos:o,diasTotales:r});return{...s,presupuesto:e.monto,gastado:a,mensaje:Qe(e.nombre,s)}}async function tt(){let e=await F(),[t,n]=await Promise.all([O(),T()]);if(!e)return{enModoSeguimiento:!0,infoCiclo:null,conSemaforo:[],sinSemaforo:{categorias:t,bolsillos:n}};let r=t.filter(e=>e.tipo===`fija`),i=t.filter(e=>e.tipo===`variable`),a=n.find(e=>e.id===P),o=n.filter(e=>e.id!==P);return{enModoSeguimiento:!1,infoCiclo:e,conSemaforo:await Promise.all([...i.map(async t=>({tipo:`categoria`,id:t.id,nombre:t.nombre,periodo:`semana`,...await $e(t,e)})),(async()=>({tipo:`bolsillo`,id:a.id,nombre:a.nombre,periodo:`mes`,...await et(a,e)}))()]),sinSemaforo:{categoriasFijas:r,otrosBolsillos:o}}}async function nt(e,t,n){let r=await F();if(!r)return null;if(e===`bolsillo`&&t===P){let e=(await T()).find(e=>e.id===P),t=await et(e,r);return rt(e.nombre,t,n,r.totalDias,r.totalDias)}if(e===`categoria`){let e=(await O()).find(e=>e.id===t);if(!e||e.tipo!==`variable`)return null;let i=await $e(e,r),a=Math.min(Math.max(x(r.semanaActual.inicio,r.hoy)+1,0),r.semanaActual.dias);return rt(e.nombre,i,n,a,r.semanaActual.dias)}return null}function rt(e,t,n,r,i){let a=N({presupuesto:t.presupuesto,gastado:w(t.gastado+n),diasTranscurridos:r,diasTotales:i});return{...a,mensaje:Qe(e,a)}}async function it(){let e=await F();if(!e)return[];let t=(await O()).filter(e=>e.tipo===`variable`),n=[];for(let r of t)for(let t of e.semanaActual.numero>1?e.semanas:[]){if(t.fin>=e.hoy||t.numero>=e.semanaActual.numero||await He(e.ciclo.id,r.id,t.numero))continue;let i=w(Je(r.monto,t,e.totalDias)-await M(r.id,t.inicio,t.fin));i>.01&&n.push({cicloId:e.ciclo.id,origenId:r.id,nombre:r.nombre,semanaNumero:t.numero,sobrante:i})}return n}async function at({cicloId:e,origenId:t,semanaNumero:n,sobrante:r,decision:i}){if(await Ue({cicloId:e,origenId:t,semanaNumero:n,sobrante:r,decision:i}),i===`ahorro`){let e=await g(),t=await e.get(`bolsillos`,`ahorro`);await e.put(`bolsillos`,{...t,saldoAcumulado:w(t.saldoAcumulado+r)})}}var I=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,L={inicio:I(`<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>`),categorias:I(`<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>`),metas:I(`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>`),resumen:I(`<path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V7"/><path d="M17 16v-7"/>`),ajustes:I(`<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>`),mas:I(`<path d="M12 5v14"/><path d="M5 12h14"/>`),historial:I(`<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/>`),flechas:I(`<path d="M8 19V5"/><path d="m4.5 8.5 3.5-3.5 3.5 3.5"/><path d="M16 5v14"/><path d="m12.5 15.5 3.5 3.5 3.5-3.5"/>`),atras:I(`<path d="M15 5l-7 7 7 7"/>`),cerrar:I(`<path d="M6 6l12 12"/><path d="M18 6 6 18"/>`),editar:I(`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>`),subir:I(`<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>`),bajar:I(`<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>`),abajo:I(`<path d="m6 9 6 6 6-6"/>`),billetera:I(`<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor"/>`),repetir:I(`<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>`)},ot={ahorro:e=>`Pasa ${C(e)} a tu cuenta de Ahorro`,imprevistos:e=>`Aparta ${C(e)} para Imprevistos`,gustos:e=>`Aparta ${C(e)} para Gustos`,reserva:e=>`Aparta ${C(e)} para Reserva`};async function st(){let[e,t]=await Promise.all([k(),T()]),n=[{id:`esenciales`,texto:`Aparta ${C(e)} para tus Esenciales (Internet, Comida, etc.)`},...t.map(e=>({id:e.id,texto:ot[e.id](e.monto)}))],r=document.createElement(`div`);r.className=`panel-fondo`,r.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Págate primero</h2>
        <button class="btn-icono" id="btn-cerrar-checklist" aria-label="Cerrar">${L.cerrar}</button>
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
        <input type="date" id="input-fecha-cobro" value="${v()}" />
      </div>

      <button type="button" class="btn btn-principal btn-grande btn-bloque" id="btn-confirmar-cobro" disabled>
        Confirmar cobro
      </button>
    </div>
  `,document.body.appendChild(r);let i=r.querySelectorAll(`input[type="checkbox"]`),a=r.querySelector(`#btn-confirmar-cobro`);i.forEach(e=>{e.addEventListener(`change`,()=>{a.disabled=![...i].every(e=>e.checked)})}),r.querySelector(`#btn-cerrar-checklist`).addEventListener(`click`,()=>r.remove()),r.addEventListener(`click`,e=>{e.target===r&&r.remove()}),a.addEventListener(`click`,async()=>{a.disabled=!0,await je(r.querySelector(`#input-fecha-cobro`).value||v()),r.remove(),await $()})}var ct=[`#14b8a6`,`#0ea5e9`,`#4f46e5`,`#8b5cf6`,`#d946ef`,`#ec4899`];function R(e){let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)>>>0;return ct[t%ct.length]}function z({titulo:e,mensaje:t,claseAlerta:n=`alerta-info`,textoConfirmar:r=`Continuar`,textoCancelar:i=`Cancelar`}){return new Promise(a=>{let o=document.createElement(`div`);o.className=`panel-fondo`,o.innerHTML=`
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
    `;let s=e=>{o.remove(),a(e)};o.querySelector(`#btn-confirmar`).addEventListener(`click`,()=>s(!0)),o.querySelector(`#btn-cancelar`).addEventListener(`click`,()=>s(!1)),o.addEventListener(`click`,e=>{e.target===o&&s(!1)}),document.body.appendChild(o)})}var B=`0`,V=null,H=!1;function lt(){return`$${B}`}function ut(){return parseFloat(B.replace(`,`,`.`))||0}function dt(){B=`0`,V=null,H=!1}async function ft(){dt();let e=await Be(),t=document.createElement(`div`);t.className=`panel-fondo`,t.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Registrar gasto</h2>
        <button class="btn-icono" id="btn-cerrar-registro" aria-label="Cerrar">${L.cerrar}</button>
      </div>

      <div class="monto-mostrado" id="monto-mostrado">${lt()}</div>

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
                  style="--color-identidad: ${R(e.id)};"
                  data-tipo="${e.tipo}"
                  data-id="${e.id}"
                  data-nombre="${e.nombre}"
                >
                  <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
                  <span class="chip-categoria__textos">
                    <span class="chip-categoria__nombre">${e.nombre}</span>
                    <span class="chip-categoria__saldo">${C(e.gastado)} / ${C(e.monto)}</span>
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
        <input type="date" id="input-fecha" max="${v()}" value="${v()}" />
      </div>

      <button type="button" class="btn btn-principal btn-grande btn-bloque" id="btn-guardar-gasto" disabled>
        Guardar
      </button>
    </div>
  `,document.body.appendChild(t),yt(t)}function pt(e){e.remove()}var mt={amarillo:`alerta-amarilla`,rojo:`alerta-roja`,pasado:`alerta-roja`},ht={amarillo:`Vas rápido`,rojo:`Cuidado`,pasado:`Te vas a exceder`};async function gt(e){let t=await nt(V.tipo,V.id,e);return!t||t.estado===`verde`||z({titulo:ht[t.estado],mensaje:t.mensaje,claseAlerta:mt[t.estado],textoConfirmar:`Registrar de todas formas`,textoCancelar:`Mejor no`})}function _t(e){let t=e.querySelector(`#btn-guardar-gasto`);t.disabled=!(ut()>0&&V!==null)}function vt(e,t){e.querySelectorAll(`.chip-categoria`).forEach(e=>e.classList.remove(`activo`)),t.classList.add(`activo`),V={tipo:t.dataset.tipo,id:t.dataset.id,nombre:t.dataset.nombre},H=!1,_t(e)}function yt(e){e.querySelector(`#btn-cerrar-registro`).addEventListener(`click`,()=>pt(e)),e.addEventListener(`click`,t=>{t.target===e&&pt(e)}),e.querySelector(`#teclado-numerico`).addEventListener(`click`,t=>{let n=t.target.closest(`button[data-tecla]`);if(!n)return;let r=n.dataset.tecla;if(r===`⌫`)B=B.length>1?B.slice(0,-1):`0`;else if(r===`,`)B.includes(`,`)||(B+=`,`);else{let[,e]=B.split(`,`);if(e!==void 0&&e.length>=2)return;B=B===`0`?r:B+r}e.querySelector(`#monto-mostrado`).textContent=lt(),_t(e)}),e.querySelector(`#selector-origenes`).addEventListener(`click`,t=>{let n=t.target.closest(`.chip-categoria`);n&&vt(e,n)}),e.querySelector(`#btn-retirar-ahorro`).addEventListener(`click`,async()=>{await z({titulo:`Estás por tocar tu Ahorro`,mensaje:`Este dinero es tu fondo de emergencia y tus metas. ¿Seguro que quieres retirar de ahí?`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, retirar de mi Ahorro`,textoCancelar:`Mejor no`})&&(H=!0,e.querySelectorAll(`.chip-categoria`).forEach(e=>e.classList.remove(`activo`)),V={tipo:`bolsillo`,id:`ahorro`,nombre:`Ahorro`},_t(e))}),e.querySelector(`#btn-guardar-gasto`).addEventListener(`click`,async()=>{let t=e.querySelector(`#btn-guardar-gasto`);t.disabled=!0;let n=ut();if(!await gt(n)){t.disabled=!1;return}try{await Ie({monto:n,origenTipo:V.tipo,origenId:V.id,nota:e.querySelector(`#input-nota`).value.trim(),fecha:e.querySelector(`#input-fecha`).value||v(),confirmoRetiroAhorro:H}),pt(e),await $()}catch(e){alert(`No se pudo guardar el gasto: ${e.message}`),t.disabled=!1}})}function U({titulo:e,izquierda:t,derecha:n=``}){return`
    <div class="hero__barra">
      ${t??`<span class="circulo circulo--logo" aria-hidden="true">$</span>`}
      <p class="hero__titulo">${e}</p>
      ${n||`<span></span>`}
    </div>
  `}function W({icono:e,etiqueta:t,href:n,id:r}){return n?`<a class="circulo" href="${n}" aria-label="${t}">${L[e]}</a>`:`<button class="circulo" type="button" id="${r}" aria-label="${t}">${L[e]}</button>`}function bt(e){return W({icono:`atras`,etiqueta:`Volver`,href:e})}function G(e){let t=C(e),n=t.startsWith(`-`),[r,i]=t.replace(`-`,``).replace(`$`,``).split(`,`);return`
    <p class="hero__cifra">${n?`−`:``}<span class="moneda">$</span>${r}<span class="decimales">,${i}</span></p>
  `}function xt(e,t,{destacada:n=!1}={}){let r=t||`Categoría eliminada`,i=r.trim().charAt(0).toUpperCase()||`?`,a=e.fecha===v()?`Hoy`:_e(e.fecha),o=e.nota?`${e.nota} · ${a}`:a;return`
    <div
      class="${n?`tarjeta-negra`:`tarjeta`} movimiento"
      data-editar-transaccion="${e.id}"
      style="cursor:pointer; --color-identidad: ${R(e.origenId)};"
    >
      <span class="avatar">${i}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${r}</p>
        <p class="movimiento__detalle">${o}</p>
      </div>
      <span class="movimiento__monto">−${C(e.monto)}</span>
    </div>
  `}var K=null;async function q(e){K=e;let[t,n,r,i]=await Promise.all([Be(),D(),tt(),j()]),a=new Map([...t.categorias,...t.bolsillos].map(e=>[e.id,e.gastado])),o=new Map([...t.categorias,...t.bolsillos].map(e=>[e.id,e.nombre])),s=t.categorias.reduce((e,t)=>e+t.gastado,0)+t.bolsillos.reduce((e,t)=>e+t.gastado,0),c=r.enModoSeguimiento?[]:await it(),l=r.conSemaforo.filter(e=>e.estado!==`verde`),u=t.bolsillos.find(e=>e.id===`ahorro`),d=i.slice(0,3);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Mis Finanzas`,derecha:W({icono:`historial`,etiqueta:`Historial de gastos`,href:`#/historial`})})}

        <p class="hero__pildora">${L.abajo.replace(`<svg`,`<svg width="12" height="12"`)}${St()}</p>
        <p class="hero__etiqueta">Gastado este período</p>
        ${G(s)}
        <p class="hero__sub">de ${C(n.ingresoMensual)} de ingreso mensual</p>

        <div class="hero__acciones">
          <a class="btn-relieve" href="#/historial">${L.subir}<span class="separador"></span>${L.bajar}</a>
          <button class="btn-relieve btn-relieve--circulo" id="btn-hero-registrar" aria-label="Registrar gasto">${L.mas}</button>
        </div>

        <div class="hero__cuadros">
          ${Ct(r)}
          <a class="cuadro" href="#/metas">
            <p class="cuadro__etiqueta">Ahorro acumulado</p>
            <p class="cuadro__valor">${C(u?.saldoAcumulado||0)}</p>
          </a>
        </div>

        <a class="hero__enlace" href="#/resumen">Ver resumen del mes</a>
      </header>

      <div class="cuerpo">
        ${r.enModoSeguimiento?Tt():``}
        ${!r.enModoSeguimiento&&wt(r.infoCiclo)?Et():``}

        ${l.length>0?`<div class="seccion"><h3 class="seccion__titulo">Alertas</h3></div>${l.map(Dt).join(``)}`:``}

        ${c.map(Ot).join(``)}

        <div class="seccion">
          <h3 class="seccion__titulo">Movimientos</h3>
          <a class="seccion__enlace" href="#/historial">Ver todo</a>
        </div>
        ${d.length>0?d.map((e,t)=>xt(e,o.get(e.origenId),{destacada:t===0})).join(``):`<div class="tarjeta texto-tenue">Todavía no registras gastos. Toca el botón + para empezar.</div>`}

        <div class="seccion"><h3 class="seccion__titulo">Esenciales</h3></div>
        ${r.enModoSeguimiento?t.categorias.map(J).join(``):[...r.conSemaforo.filter(e=>e.tipo===`categoria`).map(e=>Mt(e,a.get(e.id))),...r.sinSemaforo.categoriasFijas.map(e=>Nt(e,a.get(e.id)||0))].join(``)}

        <div class="seccion"><h3 class="seccion__titulo">Otros bolsillos</h3></div>
        ${r.enModoSeguimiento?t.bolsillos.filter(e=>e.id!==`ahorro`).map(J).join(``):[r.conSemaforo.filter(e=>e.tipo===`bolsillo`).map(e=>Mt(e,a.get(e.id))),r.sinSemaforo.otrosBolsillos.map(e=>J({...e,gastado:a.get(e.id)||0}))].flat().join(``)}

        <div class="seccion"><h3 class="seccion__titulo">Ahorro</h3></div>
        ${Pt(u)}
      </div>
    </div>
  `,Ft(e,c)}function St(){return new Date().toLocaleDateString(`es`,{weekday:`long`,day:`numeric`,month:`long`})}function Ct(e){if(e.enModoSeguimiento)return`
      <div class="cuadro">
        <p class="cuadro__etiqueta">Ciclo</p>
        <p class="cuadro__valor">Sin cobro aún</p>
      </div>
    `;let{semanaActual:t,semanas:n}=e.infoCiclo;return`
    <div class="cuadro">
      <p class="cuadro__etiqueta">Semana del ciclo</p>
      <p class="cuadro__valor">${t.numero} de ${n.length}</p>
    </div>
  `}function wt(e){return e.semanaActual.numero===e.semanas.length}function Tt(){return`
    <div class="tarjeta-negra" style="margin-bottom: 10px;">
      <p class="eyebrow">Modo seguimiento</p>
      <p style="margin-top: 6px; font-size: 15px;">
        Todavía no confirmas tu día de cobro. Sigue registrando tus gastos con normalidad:
        cuando te paguen, toca el botón de abajo y ahí arranca tu presupuesto semanal completo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `}function Et(){return`
    <div class="tarjeta-negra" style="margin-bottom: 10px;">
      <p class="eyebrow">¿Ya cobraste?</p>
      <p style="margin-top: 6px; font-size: 15px;">
        Estás en la última semana de tu ciclo. En cuanto te paguen, toca aquí para separar tu
        plata y arrancar el nuevo ciclo.
      </p>
      <button class="btn btn-blanco btn-bloque" id="btn-ya-cobre" style="margin-top: 16px;">Ya cobré</button>
    </div>
  `}function Dt(e){return`
    <div class="alerta ${e.estado===`amarillo`?`alerta-amarilla`:`alerta-roja`}">
      <p class="alerta__titulo">${e.nombre}</p>
      <p>${e.mensaje}</p>
    </div>
  `}function Ot(e){return`
    <div class="alerta alerta-info">
      <p class="alerta__titulo">Te sobró en ${e.nombre} (semana ${e.semanaNumero})</p>
      <p>Te quedaron ${C(e.sobrante)} sin gastar. ¿Qué quieres hacer con eso?</p>
      <div style="display:flex; gap:8px; margin-top: 12px; flex-wrap: wrap;">
        <button class="btn btn-principal btn-chico" data-sobrante-ahorro="${e.origenId}__${e.semanaNumero}">Pasar a Ahorro</button>
        <button class="btn btn-fantasma btn-chico" data-sobrante-semana="${e.origenId}__${e.semanaNumero}">Usar la próxima semana</button>
      </div>
    </div>
  `}var kt={amarillo:`Atención`,rojo:`Cuidado`,pasado:`Excedido`,verde:`Vas bien`},At={amarillo:`badge-amarillo`,rojo:`badge-rojo`,pasado:`badge-rojo`,verde:`badge-verde`},jt={amarillo:`es-amarillo`,rojo:`es-rojo`,pasado:`es-rojo`,verde:``};function Mt(e,t){let n=e.presupuesto>0?Math.min(100,e.gastado/e.presupuesto*100):100,r=e.periodo===`semana`?`esta semana`:`este mes`,i=R(e.id),a=e.estado===`verde`?`es-identidad`:jt[e.estado];return`
    <div class="tarjeta" style="--color-identidad: ${i};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${e.nombre}</span>
        <span class="badge ${At[e.estado]}">${kt[e.estado]}</span>
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${C(e.gastado)}</span>
        <span class="texto-tenue">de ${C(e.presupuesto)} ${r}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${a}" style="width: ${n}%;"></div>
      </div>
      ${t===void 0?``:`<p class="tarjeta__nota">En total este mes: ${C(t)}</p>`}
    </div>
  `}function Nt(e,t){let n=t>0;return`
    <div class="tarjeta" style="--color-identidad: ${R(e.id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${e.nombre}</span>
        <span class="badge ${n?`badge-verde`:`badge-gris`}">${n?`Pagado`:`Pendiente`}</span>
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${C(e.monto)}</span>
        <span class="texto-tenue">fijo al mes</span>
      </div>
      ${n?``:`<p class="tarjeta__nota">Regístralo con el botón + cuando lo pagues.</p>`}
    </div>
  `}function J(e){let t=e.monto>0?Math.min(100,e.gastado/e.monto*100):0,n=e.tipoGasto===`fija`?`Fija`:e.tipoGasto===`variable`?`Variable`:``;return`
    <div class="tarjeta" style="--color-identidad: ${R(e.id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${e.nombre}</span>
        ${n?`<span class="badge badge-gris badge-sin-punto">${n}</span>`:``}
      </div>
      <div class="tarjeta__cifras">
        <span class="cifra-media">${C(e.gastado)}</span>
        <span class="texto-tenue">de ${C(e.monto)}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno es-identidad" style="width: ${t}%;"></div>
      </div>
      ${e.acumula?`<p class="tarjeta__nota">Colchón acumulado: ${C(e.saldoAcumulado)}</p>`:``}
    </div>
  `}function Pt(e){return`
    <div class="tarjeta-negra">
      <div class="tarjeta__cabecera">
        <span style="font-size: 15px;">Ahorro protegido</span>
        <span class="texto-tenue" style="font-size: 14px;">${C(e.monto)} / mes</span>
      </div>
      <p class="cifra-grande" style="margin-top: 10px;">${C(e.saldoAcumulado||0)}</p>
      <p class="tarjeta__nota texto-tenue">
        Este dinero no se gasta directo. Se separa el día de cobro y se guarda para tu fondo
        de emergencia y tus metas.
      </p>
    </div>
  `}function Ft(e,t){e.querySelector(`#btn-hero-registrar`).addEventListener(`click`,ft);let n=e.querySelector(`#btn-ya-cobre`);n&&n.addEventListener(`click`,()=>st()),e.querySelectorAll(`[data-sobrante-ahorro]`).forEach(e=>{e.addEventListener(`click`,async()=>{let[n,r]=e.dataset.sobranteAhorro.split(`__`);await at({...t.find(e=>e.origenId===n&&String(e.semanaNumero)===r),decision:`ahorro`}),await q(K)})}),e.querySelectorAll(`[data-sobrante-semana]`).forEach(e=>{e.addEventListener(`click`,async()=>{let[n,r]=e.dataset.sobranteSemana.split(`__`);await at({...t.find(e=>e.origenId===n&&String(e.semanaNumero)===r),decision:`siguienteSemana`}),await q(K)})}),e.querySelectorAll(`[data-editar-transaccion]`).forEach(e=>{e.addEventListener(`click`,()=>{window.location.hash=`#/historial`})})}async function It(e){let t=await O(),n=t.reduce((e,t)=>e+t.monto,0),r=t.filter(e=>e.tipo===`fija`).length,i=t.length-r;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Categorías`})}
        <p class="hero__etiqueta" style="margin-top: 32px;">Esenciales al mes</p>
        ${G(n)}
        <p class="hero__sub">${r} fija${r===1?``:`s`} · ${i} variable${i===1?``:`s`}</p>
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-categoria">${L.mas}Nueva categoría</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion">
          <h3 class="seccion__titulo">Tus categorías</h3>
          <span class="texto-tenue" style="font-size: 13px;">Toca una para editarla</span>
        </div>
        ${t.map(Lt).join(``)||`<div class="tarjeta texto-tenue">Todavía no tienes categorías.</div>`}
      </div>
    </div>
  `,e.querySelector(`#btn-nueva-categoria`).addEventListener(`click`,()=>Rt(null)),e.querySelectorAll(`[data-editar]`).forEach(e=>{e.addEventListener(`click`,()=>{Rt(t.find(t=>t.id===e.dataset.editar))})})}function Lt(e){return`
    <div class="tarjeta movimiento" data-editar="${e.id}" style="cursor:pointer; --color-identidad: ${R(e.id)};">
      <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
      <div class="movimiento__texto">
        <p class="movimiento__titulo">${e.nombre}</p>
        <p class="movimiento__detalle">${e.tipo===`fija`?`Fija · pago único`:`Variable · por semana`}</p>
      </div>
      <span class="movimiento__monto">${C(e.monto)}</span>
    </div>
  `}function Rt(e){let t=e!==null,n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${t?`Editar categoría`:`Nueva categoría`}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${L.cerrar}</button>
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
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-categoria`).addEventListener(`submit`,async r=>{r.preventDefault();let i={nombre:n.querySelector(`#campo-nombre`).value.trim(),monto:parseFloat(n.querySelector(`#campo-monto`).value)||0,tipo:n.querySelector(`input[name="tipo"]:checked`).value};t?await Pe(e.id,i):await Ne(i),n.remove(),await $()});let r=n.querySelector(`#btn-borrar-categoria`);r&&r.addEventListener(`click`,async()=>{window.confirm(`¿Borrar la categoría "${e.nombre}"? Esto no se puede deshacer.`)&&(await Fe(e.id),n.remove(),await $())})}async function Y(){return(await(await g()).getAll(`metas`)).sort((e,t)=>e.orden-t.orden)}async function zt(e){let t=await g(),n=await Y(),r={id:_(),nombre:e.nombre,precioObjetivo:e.precioObjetivo,fechaObjetivo:e.fechaObjetivo||null,orden:n.length,creadaEn:Date.now()};return await t.put(`metas`,r),r}async function Bt(e,t){let n=await g(),r=await n.get(`metas`,e);if(!r)throw Error(`La meta no existe`);let i={...r,...t};return await n.put(`metas`,i),i}async function Vt(e){await(await g()).delete(`metas`,e)}async function Ht(e,t){let n=await g(),r=await Y(),i=r.findIndex(t=>t.id===e),a=t===`arriba`?i-1:i+1;if(i===-1||a<0||a>=r.length)return;let o=r[i].orden;r[i].orden=r[a].orden,r[a].orden=o,await n.put(`metas`,r[i]),await n.put(`metas`,r[a])}function Ut(e,t,n){let r=Math.max(e,0),i=0;return t.map(t=>{i=w(i+t.objetivo);let a=w(Math.min(r,t.objetivo));r=w(r-a);let o=w(Math.max(t.objetivo-a,0)),s=o<=0,c=w(Math.max(i-e,0)),l=s||n<=0?s?0:null:Math.ceil(c/n);return{id:t.id,objetivo:t.objetivo,asignado:a,faltante:o,completado:s,mesesEstimados:l}})}function Wt(e,t){return t==null?null:ge(e,t)}var Gt=`fondo-emergencia`;async function Kt(){let[e,t,n]=await Promise.all([Ee(`ahorro`),k(),Y()]),r=[{id:Gt,objetivo:t},...n.map(e=>({id:e.id,objetivo:e.precioObjetivo}))],i=Ut(e.saldoAcumulado,r,e.monto),a=v();return i.map(t=>{let r=t.id===Gt,i=r?null:n.find(e=>e.id===t.id),o=Wt(a,t.mesesEstimados),s=null;return!r&&i?.fechaObjetivo&&o&&!t.completado&&(s=x(i.fechaObjetivo,o)<=0?`a-tiempo`:`atrasado`),{...t,esFondoEmergencia:r,nombre:r?`Fondo de emergencia`:i.nombre,fechaObjetivoUsuario:r?null:i.fechaObjetivo,fechaEstimada:o,comparacionFecha:s,ahorroMensual:e.monto}})}async function qt(e){let t=await Kt(),n=t[0]?.ahorroMensual??0,r=t.findIndex(e=>!e.completado);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Metas de ahorro`})}
        <p class="hero__etiqueta" style="margin-top: 32px;">Ahorras cada mes</p>
        ${G(n)}
        <p class="hero__sub">Se llena primero la meta de arriba; al completarse, sigue la siguiente.</p>
        <div class="hero__acciones">
          <button class="btn-relieve" id="btn-nueva-meta">${L.mas}Nueva meta</button>
        </div>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">En orden de prioridad</h3></div>
        ${t.map((e,n)=>Jt(e,n,t.length,n===r)).join(``)}
      </div>
    </div>
  `,e.querySelector(`#btn-nueva-meta`).addEventListener(`click`,()=>Yt(null)),e.querySelectorAll(`[data-editar-meta]`).forEach(e=>{e.addEventListener(`click`,()=>{Yt(t.find(t=>t.id===e.dataset.editarMeta))})}),e.querySelectorAll(`[data-mover]`).forEach(e=>{e.addEventListener(`click`,async()=>{await Ht(e.dataset.mover,e.dataset.direccion),await $()})})}function Jt(e,t,n,r){let i=e.objetivo>0?Math.min(100,e.asignado/e.objetivo*100):0,a=!e.esFondoEmergencia;return`
    <div class="${r?`tarjeta-negra`:`tarjeta`}">
      <div class="tarjeta__cabecera">
        <span class="eyebrow">${e.esFondoEmergencia?`Prioridad 1 · recomendado`:`Prioridad ${t+1}`}${r?` · llenándose ahora`:``}</span>
        ${e.completado?`<span class="badge badge-verde">Completado</span>`:`<span class="eyebrow">${Math.round(i)}%</span>`}
      </div>
      <p style="font-size: 18px; margin-top: 4px;">${e.nombre}</p>

      <div class="tarjeta__cifras">
        <span class="cifra-media">${C(e.asignado)}</span>
        <span class="texto-tenue">de ${C(e.objetivo)}</span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${e.completado?``:`es-negro`}" style="width: ${i}%;"></div>
      </div>

      ${e.completado?``:`<p class="tarjeta__nota">
              ${e.mesesEstimados===null?`Configura tu ahorro mensual para estimar una fecha.`:e.mesesEstimados===0?`Ya está financiada.`:`Faltan ${C(e.faltante)} · lo completarías en ${e.mesesEstimados} mes${e.mesesEstimados===1?``:`es`} (${ve(e.fechaEstimada)})`}
            </p>`}

      ${e.fechaObjetivoUsuario?`<p class="tarjeta__nota" style="margin-top: 4px;">
              Tu fecha objetivo: ${ve(e.fechaObjetivoUsuario)}
              ${e.comparacionFecha===`a-tiempo`?` — vas a tiempo ✓`:``}
              ${e.comparacionFecha===`atrasado`?` — al ritmo actual llegarías tarde`:``}
            </p>`:``}

      ${a?`<div style="display:flex; gap:8px; margin-top: 14px;">
              <button class="btn-icono" data-editar-meta="${e.id}" aria-label="Editar meta">${L.editar}</button>
              ${t>0?`<button class="btn-icono" data-mover="${e.id}" data-direccion="arriba" aria-label="Subir prioridad">${L.subir}</button>`:``}
              ${t<n-1?`<button class="btn-icono" data-mover="${e.id}" data-direccion="abajo" aria-label="Bajar prioridad">${L.bajar}</button>`:``}
            </div>`:``}
    </div>
  `}function Yt(e){let t=e!==null,n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>${t?`Editar meta`:`Nueva meta`}</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${L.cerrar}</button>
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
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-meta`).addEventListener(`submit`,async r=>{r.preventDefault();let i={nombre:n.querySelector(`#campo-nombre`).value.trim(),precioObjetivo:parseFloat(n.querySelector(`#campo-precio`).value)||0,fechaObjetivo:n.querySelector(`#campo-fecha`).value||null};t?await Bt(e.id,i):await zt(i),n.remove(),await $()});let r=n.querySelector(`#btn-borrar-meta`);r&&r.addEventListener(`click`,async()=>{window.confirm(`¿Borrar la meta "${e.nombre}"? Esto no se puede deshacer.`)&&(await Vt(e.id),n.remove(),await $())})}async function Xt(){return(await Ae()).find(e=>e.fechaFin!==null)||null}async function Zt(e){let[t,n,r]=await Promise.all([O(),T(),Xt()]),i=[...t.map(e=>({id:e.id,nombre:e.nombre,monto:e.monto})),...n.filter(e=>e.id!==`ahorro`).map(e=>({id:e.id,nombre:e.nombre,monto:e.monto}))],a=await Promise.all(i.map(async t=>{let n=await M(t.id,e.ciclo.fechaInicio,v()),i=r?await M(t.id,r.fechaInicio,r.fechaFin):null,a=w(n-t.monto),o=i===null?null:w(n-i);return{...t,presupuestado:t.monto,real:n,anterior:i,sobregasto:a,delta:o}}));return a.sort((e,t)=>t.sobregasto-e.sobregasto),{filas:a,hayCicloAnterior:r!==null}}function Qt(e){let t=e.filter(e=>e.sobregasto>0).sort((e,t)=>t.sobregasto-e.sobregasto);if(t.length===0){let t=w(e.reduce((e,t)=>e+t.presupuestado,0)-e.reduce((e,t)=>e+t.real,0));return t>0?`Vas dentro de todos tus presupuestos. Te quedan ${C(t)} sin gastar este mes — considera pasarlos a tu Ahorro.`:`Vas dentro de todos tus presupuestos este mes. Sigue así.`}let n=t[0];return t.length===1?`Tu único sobregasto este mes es en ${n.nombre}: te pasaste por ${C(n.sobregasto)}. Revisa esa categoría la próxima semana.`:`Donde más te pasaste este mes es en ${n.nombre} (${C(n.sobregasto)} de más), seguido de ${t[1].nombre} (${C(t[1].sobregasto)} de más). Empieza por ahí.`}function $t(e,t){let n=e.filter(e=>e.monto<t),r=w(n.reduce((e,t)=>e+t.monto,0)),i=w(r*12);return{cantidad:n.length,totalMes:r,proyeccionAnual:i}}var X=`mes`,en=()=>W({icono:`historial`,etiqueta:`Historial de gastos`,href:`#/historial`});async function tn(e){let t=await F();if(!t){e.innerHTML=`
      <div class="pantalla">
        <header class="hero">
          ${U({titulo:`Resumen`,derecha:en()})}
          <p class="hero__etiqueta" style="margin-top: 32px;">Modo seguimiento</p>
          <p class="hero__sub" style="max-width: 300px; margin: 8px auto 0;">
            Confirma tu primer día de cobro desde "Hoy" para empezar a ver tu resumen semanal y mensual.
          </p>
          <div class="hero__acciones">
            <a class="btn-relieve" href="#/historial">Ver historial completo</a>
          </div>
        </header>
      </div>
    `;return}let n=X===`semana`?await nn(t):await rn(t);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Resumen`,derecha:en()})}
        <div class="segmentado">
          <button data-vista="semana" class="${X===`semana`?`activo`:``}">Esta semana</button>
          <button data-vista="mes" class="${X===`mes`?`activo`:``}">Este mes</button>
        </div>
        <p class="hero__etiqueta">${n.etiqueta}</p>
        ${G(n.gastado)}
        <p class="hero__sub">de ${C(n.presupuestado)} presupuestados</p>
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">${n.presupuestado-n.gastado>=0?`Te queda`:`Te pasaste por`}</p>
            <p class="cuadro__valor">${C(Math.abs(n.presupuestado-n.gastado))}</p>
          </div>
          <div class="cuadro">
            <p class="cuadro__etiqueta">Semana del ciclo</p>
            <p class="cuadro__valor">${t.semanaActual.numero} de ${t.semanas.length}</p>
          </div>
        </div>
      </header>

      <div class="cuerpo">${n.html}</div>
    </div>
  `,e.querySelectorAll(`[data-vista]`).forEach(t=>{t.addEventListener(`click`,async()=>{X!==t.dataset.vista&&(X=t.dataset.vista,await tn(e))})})}async function nn(e){let t=await tt(),n=e=>e.gastado-e.presupuesto,r=[...t.conSemaforo].sort((e,t)=>n(t)-n(e));return{etiqueta:`Gastado en la semana ${e.semanaActual.numero}`,gastado:r.reduce((e,t)=>e+t.gastado,0),presupuestado:r.reduce((e,t)=>e+t.presupuesto,0),html:`
      <div class="seccion">
        <h3 class="seccion__titulo">Presupuestado vs. gastado</h3>
      </div>
      ${r.map(e=>an(e.id,e.nombre,e.presupuesto,e.gastado)).join(``)}
    `}}async function rn(e){let[{filas:t,hayCicloAnterior:n},r,i]=await Promise.all([Zt(e),D(),j({desde:e.ciclo.fechaInicio,hasta:v()})]),a=Qt(t),o=$t(i,r.umbralHormiga),s=r.ultimaRevisionSuscripcionesCicloId!==e.ciclo.id;return{etiqueta:`Gastado este mes`,gastado:t.reduce((e,t)=>e+t.real,0),presupuestado:t.reduce((e,t)=>e+t.presupuestado,0),html:`
      <div class="tarjeta-negra">
        <p class="eyebrow">Tu consejo de este mes</p>
        <p style="margin-top: 6px; font-size: 15px;">${a}</p>
      </div>

      <div class="seccion">
        <h3 class="seccion__titulo">Presupuestado vs. real</h3>
        <span class="texto-tenue" style="font-size: 13px;">mayor sobregasto primero</span>
      </div>
      ${t.map(e=>an(e.id,e.nombre,e.presupuestado,e.real)).join(``)}

      ${n?on(t):``}

      ${cn(o,r.umbralHormiga)}

      <div class="pila" style="margin-top: 24px;">
        <a href="#/historial" class="btn btn-secundario btn-bloque">Ver historial completo</a>
        <a href="#/suscripciones" class="btn ${s?`btn-principal`:`btn-secundario`} btn-bloque">
          Revisar mis suscripciones${s?` · pendiente`:``}
        </a>
      </div>
    `}}function an(e,t,n,r){let i=n>0?r/n:+(r>0),a=i>=.9?`es-rojo`:i>=.75?`es-amarillo`:`es-identidad`,o=Math.min(100,i*100);return`
    <div class="tarjeta" style="--color-identidad: ${R(e)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${t}</span>
        <span style="font-size: 14px; font-variant-numeric: tabular-nums;">
          ${C(r)} <span class="texto-tenue">/ ${C(n)}</span>
        </span>
      </div>
      <div class="barra-progreso">
        <div class="barra-progreso__relleno ${a}" style="width: ${o}%;"></div>
      </div>
    </div>
  `}function on(e){let t=e.filter(e=>e.anterior!==null);return t.length===0?``:`
    <div class="seccion"><h3 class="seccion__titulo">Comparado con el mes anterior</h3></div>
    <div class="dumbbell-leyenda">
      <span><span class="punto punto--anterior"></span>Mes anterior</span>
      <span><span class="punto punto--actual"></span>Este mes</span>
    </div>
    ${t.map(sn).join(``)}
  `}function sn(e){let t=Math.max(e.anterior,e.real,1)*1.15,n=e.anterior/t*100,r=e.real/t*100,i=Math.min(n,r),a=Math.abs(r-n),o=e.real>e.anterior,s=o?`var(--color-rojo)`:`var(--color-verde)`,c=e.delta>0?`+`:e.delta<0?`−`:``;return`
    <div class="tarjeta" style="--color-identidad: ${R(e.id)};">
      <div class="tarjeta__cabecera">
        <span class="nombre-con-color"><span class="punto-identidad"></span>${e.nombre}</span>
        <span class="badge ${o?`badge-rojo`:`badge-verde`} badge-sin-punto">
          ${c}${C(Math.abs(e.delta))}
        </span>
      </div>
      <div class="dumbbell-track">
        <div class="dumbbell-linea" style="left:${i}%; width:${a}%; background:${s};"></div>
        <div class="dumbbell-punto dumbbell-punto--anterior" style="left:${n}%;"></div>
        <div class="dumbbell-punto dumbbell-punto--actual" style="left:${r}%;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top: 6px; font-size: 12px;" class="texto-tenue">
        <span>${C(e.anterior)}</span>
        <span>${C(e.real)}</span>
      </div>
    </div>
  `}function cn(e,t){return e.cantidad===0?``:`
    <div class="seccion"><h3 class="seccion__titulo">Gastos hormiga</h3></div>
    <div class="alerta alerta-amarilla">
      <p class="alerta__titulo">Menores a ${C(t)}</p>
      <p>
        Llevas ${e.cantidad} gasto${e.cantidad===1?``:`s`} pequeño${e.cantidad===1?``:`s`} este mes
        = ${C(e.totalMes)}. Al año, eso son ${C(e.proyeccionAnual)}.
      </p>
    </div>
  `}var Z={busqueda:``,origenId:``,desde:``,hasta:``};async function Q(e){let[t,n,r]=await Promise.all([j(),O(),T()]),i=[...n.map(e=>({...e,_origenTipo:`categoria`})),...r.map(e=>({...e,_origenTipo:`bolsillo`}))],a=new Map(i.map(e=>[e.id,e.nombre])),o=t.filter(e=>{let t=a.get(e.origenId)||``,n=!Z.busqueda||e.nota.toLowerCase().includes(Z.busqueda.toLowerCase())||t.toLowerCase().includes(Z.busqueda.toLowerCase()),r=!Z.origenId||e.origenId===Z.origenId,i=!Z.desde||e.fecha>=Z.desde,o=!Z.hasta||e.fecha<=Z.hasta;return n&&r&&i&&o}),s=o.reduce((e,t)=>e+t.monto,0),c=Z.busqueda||Z.origenId||Z.desde||Z.hasta,l=document.activeElement?.id===`input-busqueda`;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Historial`,izquierda:W({icono:`atras`,etiqueta:`Volver`,id:`btn-volver`})})}
        <p class="hero__etiqueta" style="margin-top: 32px;">${c?`Total filtrado`:`Total registrado`}</p>
        ${G(s)}
        <p class="hero__sub">${o.length} gasto${o.length===1?``:`s`}</p>
      </header>

      <div class="cuerpo">
        <div class="campo">
          <input type="text" id="input-busqueda" placeholder="Buscar por nota o categoría" value="${Z.busqueda}" />
        </div>

        <div class="campo">
          <select id="select-origen">
            <option value="">Todas las categorías y bolsillos</option>
            ${i.map(e=>`<option value="${e.id}" ${Z.origenId===e.id?`selected`:``}>${e.nombre}</option>`).join(``)}
          </select>
        </div>

        <div style="display:flex; gap:8px;">
          <div class="campo" style="flex:1; min-width:0;">
            <label>Desde</label>
            <input type="date" id="input-desde" value="${Z.desde}" />
          </div>
          <div class="campo" style="flex:1; min-width:0;">
            <label>Hasta</label>
            <input type="date" id="input-hasta" value="${Z.hasta}" />
          </div>
        </div>

        <div class="seccion">
          <h3 class="seccion__titulo">Movimientos</h3>
          <span class="texto-tenue" style="font-size: 13px;">Toca uno para editarlo</span>
        </div>
        ${o.map((e,t)=>xt(e,a.get(e.origenId),{destacada:t===0})).join(``)||`<div class="tarjeta texto-tenue">No hay gastos con estos filtros.</div>`}
      </div>
    </div>
  `;let u=e.querySelector(`#input-busqueda`);l&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length)),e.querySelector(`#btn-volver`).addEventListener(`click`,()=>{window.history.length>1?window.history.back():window.location.hash=``}),u.addEventListener(`input`,t=>{Z.busqueda=t.target.value,Q(e)}),e.querySelector(`#select-origen`).addEventListener(`change`,t=>{Z.origenId=t.target.value,Q(e)}),e.querySelector(`#input-desde`).addEventListener(`change`,t=>{Z.desde=t.target.value,Q(e)}),e.querySelector(`#input-hasta`).addEventListener(`change`,t=>{Z.hasta=t.target.value,Q(e)}),e.querySelectorAll(`[data-editar-transaccion]`).forEach(e=>{e.addEventListener(`click`,()=>{ln(t.find(t=>t.id===e.dataset.editarTransaccion),i)})})}function ln(e,t){let n=document.createElement(`div`);n.className=`panel-fondo`,n.innerHTML=`
    <div class="panel-hoja">
      <div class="panel-hoja__cabecera">
        <h2>Editar gasto</h2>
        <button class="btn-icono" id="btn-cerrar-form" aria-label="Cerrar">${L.cerrar}</button>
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
          <input type="date" id="campo-fecha" required max="${v()}" value="${e.fecha}" />
        </div>

        <div class="campo">
          <label>Nota</label>
          <input type="text" id="campo-nota" maxlength="80" value="${e.nota||``}" />
        </div>

        <button type="submit" class="btn btn-principal btn-grande btn-bloque">Guardar</button>
        <button type="button" class="btn btn-peligro btn-bloque" id="btn-borrar-transaccion" style="margin-top: 12px;">Borrar gasto</button>
      </form>
    </div>
  `,document.body.appendChild(n),n.querySelector(`#btn-cerrar-form`).addEventListener(`click`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),n.querySelector(`#form-transaccion`).addEventListener(`submit`,async r=>{r.preventDefault();let i=t.find(e=>e.id===n.querySelector(`#campo-origen`).value);(i.id!==`ahorro`||e.origenId===`ahorro`||await z({titulo:`Estás por tocar tu Ahorro`,mensaje:`Vas a mover este gasto para que salga de tu Ahorro. ¿Seguro?`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, mover a Ahorro`,textoCancelar:`Mejor no`}))&&(await Le(e.id,{monto:parseFloat(n.querySelector(`#campo-monto`).value)||0,fecha:n.querySelector(`#campo-fecha`).value,nota:n.querySelector(`#campo-nota`).value.trim(),origenId:i.id,origenTipo:i._origenTipo}),n.remove(),await $())}),n.querySelector(`#btn-borrar-transaccion`).addEventListener(`click`,async()=>{window.confirm(`¿Borrar este gasto? Esto no se puede deshacer.`)&&(await Re(e.id),n.remove(),await $())})}async function un(e){let[t,,n]=await Promise.all([O(),D(),F()]),r=t.filter(e=>e.tipo===`fija`),i=r.reduce((e,t)=>e+t.monto,0);e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Suscripciones`,izquierda:bt(`#/resumen`)})}
        <p class="hero__etiqueta" style="margin-top: 32px;">Pagas en fijos cada mes</p>
        ${G(i)}
        <p class="hero__sub" style="max-width: 300px; margin: 6px auto 0;">
          ¿Lo usaste este mes? ¿Te ayuda a ganar dinero o a mejorar? Si no, bórralo de una vez.
        </p>
      </header>

      <div class="cuerpo">
        <div class="seccion"><h3 class="seccion__titulo">Tus gastos fijos</h3></div>
        ${r.map(dn).join(``)||`<div class="tarjeta texto-tenue">No tienes categorías fijas todavía.</div>`}

        <button class="btn btn-principal btn-grande btn-bloque" id="btn-terminar-revision" style="margin-top: 24px;">
          Ya revisé todo esto
        </button>
      </div>
    </div>
  `,e.querySelectorAll(`[data-borrar-suscripcion]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.borrarSuscripcion,n=r.find(e=>e.id===t);window.confirm(`¿Borrar "${n.nombre}"? Esto cancela el seguimiento de este gasto fijo en la app.`)&&(await Fe(t),e.closest(`.tarjeta`).remove())})}),e.querySelector(`#btn-terminar-revision`).addEventListener(`click`,async()=>{n&&await Me({ultimaRevisionSuscripcionesCicloId:n.ciclo.id}),window.location.hash=`#/resumen`})}function dn(e){return`
    <div class="tarjeta" style="--color-identidad: ${R(e.id)};">
      <div class="movimiento" style="padding: 0;">
        <span class="avatar">${e.nombre.trim().charAt(0).toUpperCase()}</span>
        <div class="movimiento__texto">
          <p class="movimiento__titulo">${e.nombre}</p>
          <p class="movimiento__detalle">¿La sigues usando y te conviene?</p>
        </div>
        <span class="movimiento__monto">${C(e.monto)}</span>
      </div>
      <button class="btn btn-peligro btn-chico btn-bloque" data-borrar-suscripcion="${e.id}" style="margin-top: 12px;">
        No, cancelar / borrar esta
      </button>
    </div>
  `}var fn=[`configuracion`,`categorias`,`bolsillos`,`transacciones`,`ciclos`,`cierresSemana`,`metas`],pn=1;async function mn(){let e=await g(),t={};for(let n of fn)t[n]=await e.getAll(n);return{version:pn,generadoEn:new Date().toISOString(),app:`finanzas-personales`,datos:t}}async function hn(e){if(!e||typeof e!=`object`||!e.datos)throw Error(`El archivo no tiene el formato de un respaldo válido`);let t=(await g()).transaction(fn,`readwrite`);for(let n of fn){let r=t.objectStore(n);await r.clear();let i=e.datos[n]||[];for(let e of i)await r.put(e)}await t.done}function gn(e,t,n){let r=new Blob([e],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(i)}async function _n(){let e=await mn(),t=new Date().toISOString().slice(0,10);gn(JSON.stringify(e,null,2),`respaldo-finanzas-${t}.json`,`application/json`)}function vn(e){let t=String(e??``);return t.includes(`,`)||t.includes(`"`)||t.includes(`
`)?`"${t.replace(/"/g,`""`)}"`:t}async function yn(){let[e,t,n]=await Promise.all([j(),O(),T()]),r=new Map([...t,...n].map(e=>[e.id,e.nombre]));gn(`﻿`+[[`Fecha`,`Categoria`,`Monto`,`Nota`],...e.map(e=>[ve(e.fecha),r.get(e.origenId)||`Categoría eliminada`,C(e.monto),e.nota||``])].map(e=>e.map(vn).join(`,`)).join(`\r
`),`historial-finanzas-${new Date().toISOString().slice(0,10)}.csv`,`text/csv;charset=utf-8`)}function bn(e){let t=document.getElementById(`aviso-flotante`);t&&t.remove();let n=document.createElement(`div`);n.id=`aviso-flotante`,n.className=`aviso-flotante`,n.textContent=e,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add(`visible`)),setTimeout(()=>{n.classList.remove(`visible`),setTimeout(()=>n.remove(),250)},1800)}async function xn(e){let[t,n,r,i]=await Promise.all([D(),T(),k(),ke()]),a=r+n.reduce((e,t)=>e+t.monto,0),o=t.ingresoMensual-a;e.innerHTML=`
    <div class="pantalla">
      <header class="hero">
        ${U({titulo:`Ajustes`})}
        <p class="hero__etiqueta" style="margin-top: 32px;">Ingreso mensual</p>
        ${G(t.ingresoMensual)}
        <p class="hero__sub">Cobras alrededor del día ${t.diaCobroEsperado}</p>
        <div class="hero__cuadros">
          <div class="cuadro">
            <p class="cuadro__etiqueta">Repartido</p>
            <p class="cuadro__valor">${C(a)}</p>
          </div>
          <div class="cuadro" style="${o<0?`border-color: var(--color-rojo);`:``}">
            <p class="cuadro__etiqueta">${o<0?`Te pasaste por`:`Sin asignar`}</p>
            <p class="cuadro__valor">${C(Math.abs(o))}</p>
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
              <span style="font-variant-numeric: tabular-nums;">${C(r)}</span>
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
              <span style="font-variant-numeric: tabular-nums;">${C(Math.abs(o))}</span>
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
  `;let s=e.querySelector(`#btn-confirmar-nuevo-cobro`);s&&s.addEventListener(`click`,()=>st()),e.querySelector(`#btn-descargar-respaldo`).addEventListener(`click`,()=>_n()),e.querySelector(`#btn-exportar-csv`).addEventListener(`click`,()=>yn()),e.querySelector(`#btn-reiniciar-todo`).addEventListener(`click`,async()=>{await z({titulo:`Vas a borrar TODO`,mensaje:`Se borran todos tus gastos, ciclos, metas y bolsillos acumulados. Las categorías vuelven a los valores de ejemplo. Esto no se puede deshacer.`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, quiero borrar todo`,textoCancelar:`Cancelar`})&&await z({titulo:`¿Estás totalmente seguro?`,mensaje:`Última confirmación: no hay forma de recuperar estos datos después, salvo que tengas un respaldo descargado.`,claseAlerta:`alerta-roja`,textoConfirmar:`Borrar todo definitivamente`,textoCancelar:`Mejor no`})&&(await we(),window.location.hash=``,window.location.reload())});let c=e.querySelector(`#input-restaurar`);e.querySelector(`#btn-restaurar-respaldo`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files[0];if(!e)return;let t=await z({titulo:`Vas a reemplazar todos tus datos`,mensaje:`Se borrará todo lo que tienes ahora en la app y se reemplazará por lo que hay en "${e.name}". Esto no se puede deshacer.`,claseAlerta:`alerta-roja`,textoConfirmar:`Sí, restaurar este respaldo`,textoCancelar:`Cancelar`});if(c.value=``,t)try{let t=await e.text();await hn(JSON.parse(t)),alert(`Respaldo restaurado. La app se va a recargar.`),window.location.hash=``,window.location.reload()}catch(e){alert(`No se pudo restaurar el respaldo: ${e.message}`)}}),e.querySelector(`#form-ajustes`).addEventListener(`submit`,async t=>{t.preventDefault(),await Me({ingresoMensual:parseFloat(e.querySelector(`#campo-ingreso`).value)||0,diaCobroEsperado:parseInt(e.querySelector(`#campo-dia-cobro`).value,10)||1,umbralHormiga:parseFloat(e.querySelector(`#campo-umbral-hormiga`).value)||0});let n=e.querySelectorAll(`[data-bolsillo]`);for(let e of n)await De(e.dataset.bolsillo,parseFloat(e.value)||0);await $(),bn(`Cambios guardados`)})}var Sn=[{id:`hoy`,href:`#`,icono:`inicio`,etiqueta:`Hoy`},{id:`categorias`,href:`#/categorias`,icono:`categorias`,etiqueta:`Categorías`},{id:`metas`,href:`#/metas`,icono:`metas`,etiqueta:`Metas`},{id:`resumen`,href:`#/resumen`,icono:`resumen`,etiqueta:`Resumen`},{id:`ajustes`,href:`#/ajustes`,icono:`ajustes`,etiqueta:`Ajustes`}];function Cn(e){let t=document.getElementById(`nav-inferior`);t&&(t.innerHTML=Sn.map(t=>`
      <a
        class="nav-inferior__item ${t.id===e?`activo`:``}"
        href="${t.href}"
        aria-label="${t.etiqueta}"
        ${t.id===e?`aria-current="page"`:``}
      >${L[t.icono]}</a>
    `).join(``))}var wn={"":{render:q,id:`hoy`},"#/categorias":{render:It,id:`categorias`},"#/metas":{render:qt,id:`metas`},"#/resumen":{render:tn,id:`resumen`},"#/historial":{render:Q,id:`resumen`},"#/suscripciones":{render:un,id:`resumen`},"#/ajustes":{render:xn,id:`ajustes`}},Tn;function En(){return wn[window.location.hash]||wn[``]}async function Dn(){let e=En();Cn(e.id),await e.render(Tn)}async function $(){await Dn()}function On(e){Tn=e,window.addEventListener(`hashchange`,Dn),Dn()}function kn(){let e=e=>e.preventDefault();document.addEventListener(`gesturestart`,e),document.addEventListener(`gesturechange`,e),document.addEventListener(`gestureend`,e)}async function An(){kn(),await Ce();let e=document.getElementById(`app`);e.innerHTML=`
    <main id="vista"></main>
    <div class="barra-inferior">
      <nav id="nav-inferior" class="nav-inferior"></nav>
      <button id="fab-registro" class="fab-registro" aria-label="Registrar gasto">${L.mas}</button>
    </div>
  `,document.getElementById(`fab-registro`).addEventListener(`click`,ft),On(document.getElementById(`vista`))}An();