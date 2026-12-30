const $ = s => document.querySelector(s);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const pesos = n => '$' + n.toLocaleString('es-CL');
const wa = t => 'https://wa.me/56949179180?text=' + encodeURIComponent(t);
const seguro = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const precio = p => p ? pesos(p) : 'Consultar';
for (const a of document.querySelectorAll('[data-wa]')) a.href = wa(a.dataset.wa);
for (const e of document.querySelectorAll('[data-texto]')) e.textContent = window.DATOS?.textos?.[e.dataset.texto] ?? e.textContent;

/* ---------- La carta: la del panel del local o, si no responde, la escrita en carta.js ---------- */
const CARTA = window.DATOS?.menu ? Object.entries(window.DATOS.menu).map(([id, c]) => ({ id, t: c.label, nota: c.note, items: c.items.map(i => [i.n, i.p, i.d, i.img && (/^https?:/.test(i.img) ? i.img : 'fotos/' + i.img)]) })) : CARTA_BASE;
const conFoto = CARTA.flatMap(c => c.items.filter(i => i[3]));
const vaso = f => /(tonica|naranja|latte|mocha)\.webp$/.test(f); // los vasos vienen recortados
// Precio al día de un producto que la página nombra fuera de la carta.
const deCarta = n => CARTA.flatMap(c => c.items).find(i => i[0] === n);

/* ---------- Mostrador: la galleta llega en dos mitades que caen una sobre otra ---------- */
const SABORES = [
  ['nutella', 'Rellena de Nutella', '#a4602c'], ['red-velvet', 'Red velvet', '#a3202e'], ['mani', 'Rellena de maní', '#c98a24'],
  ['nutella-cacao', 'Dark rellena de Nutella', '#7a4527'], ['cranberry', 'Cranberry y chocolate blanco', '#c7a052'], ['dark', 'Dark 70 % cacao', '#6b3a22'],
].map(([f, n, luz]) => ({ f, n, luz, item: deCarta(n) })).filter(s => s.item); // si el dueño la saca de la carta, también sale de aquí
const mostrador = $('#mostrador'), galleta = $('#galleta'), puntos = $('#puntos');
let sabor = -1;
puntos.innerHTML = SABORES.map(s => `<button type="button" aria-label="${seguro(s.n)}" style="--c:${s.luz}"></button>`).join('');
async function mostrar(i) {
  const este = sabor = (i + SABORES.length) % SABORES.length, s = SABORES[este];
  const par = ['b', 'a'].map(m => { const x = new Image(); x.src = `fotos/${s.f}-${m}.webp`; x.alt = ''; x.className = 'mitad ' + m; return x; });
  await Promise.all(par.map(x => x.decode().catch(() => {})));
  if (este !== sabor) return;
  for (const v of galleta.querySelectorAll('.mitad')) { v.classList.add('sale'); setTimeout(() => v.remove(), 380); }
  galleta.append(...par);
  galleta.setAttribute('aria-label', `${s.n}. Tocar para ver la siguiente galleta`);
  mostrador.style.setProperty('--luz', s.luz);
  $('#sabor-n').textContent = s.n; $('#sabor-d').textContent = s.item[2] ?? ''; $('#sabor-p').textContent = precio(s.item[1]);
  [...puntos.children].forEach((b, k) => b.setAttribute('aria-current', k === este));
}
galleta.onclick = () => mostrar(sabor + 1);
$('#antes').onclick = () => mostrar(sabor - 1);
$('#despues').onclick = () => mostrar(sabor + 1);
puntos.onclick = e => { const k = [...puntos.children].indexOf(e.target); if (k >= 0) mostrar(k); };
let x0 = null;
mostrador.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
mostrador.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) mostrar(sabor + (d < 0 ? 1 : -1)); }, { passive: true });
SABORES.length ? mostrar(0) : mostrador.remove();

/* ---------- Ficha de un producto ---------- */
const plato = $('#plato');
function servir([n, p, d, img]) {
  const i = plato.querySelector('img'); i.src = img; i.className = vaso(img) ? 'vaso' : '';
  $('#plato-n').textContent = n; $('#plato-d').textContent = d ?? ''; $('#plato-p').textContent = precio(p);
  $('#plato-wa').href = wa(`¡Hola! Quiero preguntar por: ${n} 😊`);
  plato.showModal();
}
plato.onclick = e => { if (e.target === plato || e.target.closest('.cerrar')) plato.close(); };

/* ---------- Bebidas frías en la barra ---------- */
const frias = conFoto.filter(i => vaso(i[3]));
$('#vasos').innerHTML = frias.map((i, n) => `<li style="--n:${n}"><button type="button" data-n="${conFoto.indexOf(i)}"><img src="${seguro(i[3])}" alt="" loading="lazy" width="390" height="520"><b>${seguro(i[0])}</b></button><small>${seguro(i[2] ?? '')}</small></li>`).join('');
if (!frias.length) $('.barra-fria').hidden = true;

/* ---------- Carta ---------- */
$('#lista').innerHTML = CARTA.map(c => {
  const f = c.items.filter(i => i[3]), s = c.items.filter(i => !i[3]);
  return `<section class="categoria" id="c-${seguro(c.id)}"><h2>${seguro(c.t)}</h2>${c.nota ? `<p class="texto">${seguro(c.nota)}</p>` : ''}
    ${f.length ? `<ul class="platos">${f.map(i => `<li><button type="button" data-n="${conFoto.indexOf(i)}"${vaso(i[3]) ? ' class="vaso"' : ''} aria-label="Ver ${seguro(i[0])}"><img src="${seguro(i[3])}" alt="" loading="lazy" width="560" height="560"></button><div><b>${seguro(i[0])}</b><span class="precio">${precio(i[1])}</span>${i[2] ? `<small>${seguro(i[2])}</small>` : ''}</div></li>`).join('')}</ul>` : ''}
    ${s.length ? `<ul class="lineas">${s.map(i => `<li><b>${seguro(i[0])}</b><i></i><span class="precio">${precio(i[1])}</span>${i[2] ? `<small>${seguro(i[2])}</small>` : ''}</li>`).join('')}</ul>` : ''}</section>`;
}).join('');
$('#chips').innerHTML = CARTA.map(c => `<a href="#carta/${seguro(c.id)}">${seguro(c.t)}</a>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) servir(conFoto[b.dataset.n]); });

/* ---------- Tu caja: tres productos, se cierra sola y queda amarrada con la cinta ---------- */
const OPCIONES = [...SABORES.map(s => ({ n: s.n, f: `fotos/${s.f}.webp` })), { n: 'Pizza Nutella', f: 'fotos/pizza.webp' }].filter(o => deCarta(o.n));
const caja = $('#caja-box'), puestos = [...caja.querySelectorAll('.puesto')], elegidos = [null, null, null];
const valor = deCarta('Box personalizada')?.[1];
let cierre;
$('#opciones').innerHTML = OPCIONES.map((o, k) => `<li><button type="button" data-o="${k}"><img src="${o.f}" alt="" loading="lazy"><span>${seguro(o.n)}</span></button></li>`).join('');
function pintar() {
  const faltan = elegidos.filter(x => !x).length;
  puestos.forEach((p, k) => { const o = elegidos[k]; if (p.dataset.f !== (o?.f ?? '')) { p.dataset.f = o?.f ?? ''; p.innerHTML = o ? `<img src="${o.f}" alt="">` : ''; } p.disabled = !o; p.setAttribute('aria-label', o ? `Sacar ${o.n}` : 'Espacio vacío'); });
  $('#cuenta').textContent = faltan === 3 ? 'Elige tres productos.' : faltan ? `Te ${faltan === 1 ? 'falta uno' : 'faltan dos'}. Toca uno de la caja para sacarlo.` : 'Tu caja está lista.';
  $('#pedir-caja').hidden = $('#abrir-caja').hidden = faltan > 0;
  $('#opciones').inert = !faltan;
  clearTimeout(cierre);
  if (faltan) caja.classList.remove('cerrada'); else cierre = setTimeout(() => caja.classList.add('cerrada'), quieto ? 0 : 900);
  $('#pedir-caja').href = wa(`¡Hola! Quiero una box personalizada 🎁\n${elegidos.filter(Boolean).map(o => '· ' + o.n).join('\n')}`);
}
$('#opciones').onclick = e => { const b = e.target.closest('[data-o]'), k = elegidos.indexOf(null); if (b && k >= 0) { elegidos[k] = OPCIONES[b.dataset.o]; pintar(); if (matchMedia('(max-width:819px)').matches) caja.scrollIntoView({ block: 'center', behavior: quieto ? 'instant' : 'smooth' }); } };
puestos.forEach((p, k) => p.onclick = () => { if (!caja.classList.contains('cerrada')) { elegidos[k] = null; pintar(); } });
$('#abrir-caja').onclick = () => { elegidos[2] = null; pintar(); };
$('#valor-caja').textContent = valor ? pesos(valor) : 'Precio por WhatsApp';
pintar();

// Marca en la barra la categoría que se está mirando.
const chips = [...$('#chips').children];
const vigia = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) {
  const chip = chips.find(a => a.hash === '#carta/' + e.target.id.slice(2));
  chips.forEach(a => a.classList.toggle('aqui', a === chip));
  $('#chips').scrollTo({ left: chip.offsetLeft - 20, behavior: 'smooth' });
} }, { rootMargin: '-25% 0px -70%' });
document.querySelectorAll('.categoria').forEach(s => vigia.observe(s));
// Lo que aparece al bajar.
const asoma = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); asoma.unobserve(e.target); } }, { rootMargin: '0px 0px -12%' });
document.querySelectorAll('.asoma').forEach(x => asoma.observe(x));
