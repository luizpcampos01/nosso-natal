(() => {
'use strict';
const D = window.DADOS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const espera = ms => new Promise(r => setTimeout(r, reduz ? Math.min(ms, 60) : ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const vibrar = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* ================= ESTADO (volta onde parou) ================= */
const CHAVE = 'presente-natal-livia-v1';
const PADRAO = { etapa: 'abertura', presentes: [], pagina: 0, maxPagina: 0, qcFeito: false, promessas: [], motivos: [], raspou: false, cadernoLido: false, qcInicio: 0 };
let E;
try { E = Object.assign({}, PADRAO, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) { E = Object.assign({}, PADRAO); }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) {} };

/* ================= UTILIDADES ================= */
function polaroid(id, o = {}) {
  const f = D.fotos[id]; if (!f) return '';
  const leg = o.legenda != null ? o.legenda : f.legenda;
  const r = o.r != null ? o.r : rnd(-4, 4).toFixed(1);
  return `<figure class="polaroid ${o.cls || ''}" style="--r:${r}deg${o.ar ? ';--ar:' + o.ar : ''}" data-foto="${id}" data-legenda="${encodeURIComponent(leg)}">
    <img src="${f.src}" alt="${leg.replace(/"/g, '')}" loading="lazy" decoding="async">
    <figcaption>${leg}${o.data ? `<small>${o.data}</small>` : ''}</figcaption></figure>`;
}
function imgFoto(id, extra = '') {
  const f = D.fotos[id];
  return `<img src="${f.src}" alt="${f.legenda.replace(/"/g, '')}" loading="lazy" decoding="async" data-foto="${id}" ${extra}>`;
}
function montarSpotify(slot) {
  if (!slot || slot.querySelector('iframe')) return;
  const m = D.musicas[slot.dataset.musica]; if (!m) return;
  const f = document.createElement('iframe');
  f.src = m.embed + '?utm_source=generator&theme=0';
  f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  f.loading = 'lazy'; f.title = `${m.nome}, ${m.artista}`;
  slot.appendChild(f);
}
function luzinhas(box, n = 14) {
  const cores = ['#ffd56b', '#ff5a5a', '#7dff9a', '#b98bff', '#ff9ad5', '#6bd5ff'];
  box.innerHTML = Array.from({ length: n }, (_, i) =>
    `<i style="--c:${cores[i % cores.length]};--d:${rnd(1.2, 2.8).toFixed(2)}s;--y:${(Math.sin(i / (n - 1) * Math.PI) * 18).toFixed(0)}px;animation-delay:${rnd(0, 2).toFixed(2)}s"></i>`).join('');
}

/* ================= NEVE ================= */
const neve = (() => {
  const cv = $('#neve'), cx = cv.getContext('2d');
  let flocos = [], alvo = 30, W = 0, H = 0, dpr = 1;
  function tam() { dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function novo(topo) { return { x: Math.random() * W, y: topo ? -10 : Math.random() * H, r: rnd(1, 3.2), vy: rnd(.3, 1.1), vx: rnd(-.3, .3), f: rnd(0, 6) }; }
  function passo() {
    cx.clearRect(0, 0, W, H);
    while (flocos.length < alvo) flocos.push(novo(flocos.length > 10));
    if (flocos.length > alvo) flocos.length = alvo;
    cx.fillStyle = 'rgba(255,255,255,.8)';
    for (const p of flocos) {
      p.f += .02; p.y += p.vy; p.x += p.vx + Math.sin(p.f) * .3;
      if (p.y > H + 5) Object.assign(p, novo(true));
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
    }
    if (!reduz) requestAnimationFrame(passo);
  }
  tam(); addEventListener('resize', tam);
  passo();
  return { set(n) { alvo = reduz ? Math.min(n, 20) : n; if (reduz) passo(); } };
})();

/* ================= PROGRESSO ================= */
let PAGINAS = [];
function progresso() {
  const total = 5 + PAGINAS.length + 1;
  let f = E.presentes.length;
  if (E.etapa === 'album' || E.etapa === 'caderninho') f += E.maxPagina + 1;
  if (E.etapa === 'caderninho' && E.cadernoLido) f += 1;
  $('#progresso span').style.width = Math.min(100, f / total * 100) + '%';
}

/* ================= TELAS ================= */
function mostrar(id) {
  $$('.tela').forEach(t => t.classList.toggle('ativa', t.id === id));
  E.etapa = id; salvar(); progresso();
  neve.set({ abertura: 18, casa: 35, album: 22, caderninho: 150 }[id] || 25);
}

/* ================= SOM ================= */
$('#btnSom').addEventListener('click', () => {
  const p = $('#painelSom'); p.hidden = !p.hidden;
  if (!p.hidden) { montarSpotify($('.spotify-slot', p)); $('#btnSom').classList.add('tocando'); }
});
$('.fechar-painel').addEventListener('click', () => { $('#painelSom').hidden = true; });

/* ================= LIGHTBOX ================= */
document.addEventListener('click', ev => {
  const alvo = ev.target.closest('[data-foto]');
  if (!alvo || alvo.closest('[data-nozoom]')) return;
  const f = D.fotos[alvo.dataset.foto]; if (!f) return;
  $('#lbImg').src = f.src;
  $('#lbLegenda').textContent = alvo.dataset.legenda ? decodeURIComponent(alvo.dataset.legenda) : f.legenda;
  $('#lbData').textContent = f.data;
  $('#lightbox').hidden = false;
});
$('#lightbox').addEventListener('click', ev => { if (ev.target.closest('.polaroid') && !ev.target.closest('.lb-fechar')) return; $('#lightbox').hidden = true; });
$('.lb-fechar').addEventListener('click', () => { $('#lightbox').hidden = true; });

/* ================= ABERTURA ================= */
function abertura() {
  luzinhas($('#abertura .luzinhas'), 12);
  const hora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  $('#horaAbertura').textContent = hora();
  setInterval(() => { $('#horaAbertura').textContent = hora(); }, 15000);
  $('#notifDe').textContent = D.notificacao.de;
  $('#notifTexto').textContent = D.notificacao.texto;
  setTimeout(() => { $('#notificacao').classList.add('desceu'); $('#dicaAbertura').classList.add('ver'); }, 1800);
  $('#notificacao').addEventListener('click', () => { vibrar(20); montarCasa(); mostrar('casa'); });
}

/* ================= ILUSTRAÇÕES ================= */
const chapeu = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-13 -2 Q-8 -30 14 -32 Q6 -18 13 -2Z" fill="#b3202e"/><rect x="-16" y="-5" width="32" height="9" rx="4.5" fill="#fbf6ee"/><circle cx="15" cy="-32" r="5.5" fill="#fbf6ee"/></g>`;
const pato = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-40 -8 Q-64 -26 -56 -2 Z" fill="#fbf8f2" stroke="#d6cdbd" stroke-width="2"/>
  <ellipse cx="0" cy="0" rx="46" ry="30" fill="#fbf8f2" stroke="#d6cdbd" stroke-width="2"/>
  <path d="M-16 -4 Q8 -16 24 4 Q2 16 -16 -4Z" fill="#ebe3d3"/>
  <path d="M18 -12 Q22 -38 28 -46" stroke="#fbf8f2" stroke-width="22" stroke-linecap="round" fill="none"/>
  <circle cx="30" cy="-52" r="17" fill="#fbf8f2" stroke="#d6cdbd" stroke-width="2"/>
  <path d="M18 -12 Q22 -38 28 -46" stroke="#fbf8f2" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M44 -55 Q62 -55 63 -48 Q56 -42 44 -46Z" fill="#f29a2e"/>
  <circle cx="36" cy="-56" r="2.8" fill="#2a1a12"/><ellipse cx="38" cy="-47" rx="4" ry="2.4" fill="#f4a9a9" opacity=".55"/>
  <path d="M-8 28 l-7 9 h15z M12 28 l-7 9 h15z" fill="#f29a2e"/>
  ${chapeu(28, -66, 1, -8)}</g>`;
const onofre = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fffdf8" stroke="#e0d8c8" stroke-width="2">
  <circle cx="-40" cy="-14" r="16"/><circle cx="-30" cy="10" r="18"/><circle cx="30" cy="14" r="16"/><circle cx="-18" cy="0" r="26"/><circle cx="20" cy="2" r="24"/><circle cx="0" cy="-6" r="30"/>
  <path d="M0 -56 L3 -78 L15 -60Z M22 -60 L33 -78 L35 -56Z"/>
  <circle cx="0" cy="-36" r="14"/><circle cx="32" cy="-34" r="13"/><circle cx="16" cy="-42" r="22"/>
  <g stroke="none"><circle cx="9" cy="-44" r="3" fill="#2a1a12"/><circle cx="24" cy="-44" r="3" fill="#2a1a12"/><ellipse cx="16.5" cy="-35" rx="3.6" ry="2.8" fill="#2a1a12"/>
  <path d="M12 -30 Q16.5 -26 21 -30" stroke="#2a1a12" stroke-width="1.6" fill="none"/><ellipse cx="16.5" cy="-27" rx="2.6" ry="3" fill="#f48a9a"/>
  <ellipse cx="5" cy="-36" rx="3.5" ry="2" fill="#f7b6be" opacity=".6"/><ellipse cx="28" cy="-36" rx="3.5" ry="2" fill="#f7b6be" opacity=".6"/></g>
  <g stroke="none">${chapeu(16, -62, .95, -12)}</g></g>`;
const mileide = (x, y, s, id = '') => `<g ${id ? `id="${id}"` : ''} transform="translate(${x} ${y}) scale(${s})" style="cursor:pointer">
  <rect x="-72" y="-62" width="160" height="100" fill="#000" fill-opacity="0"/>
  <path d="M-44 4 Q-70 -6 -64 -26" stroke="#1d1a1c" stroke-width="8" stroke-linecap="round" fill="none"/>
  <ellipse cx="0" cy="6" rx="48" ry="22" fill="#1d1a1c"/>
  <rect x="24" y="16" width="44" height="12" rx="6" fill="#1d1a1c"/><rect x="18" y="22" width="40" height="11" rx="5.5" fill="#232023"/>
  <circle cx="64" cy="24" r="1.8" fill="#8a5a2b"/><circle cx="-20" cy="0" r="1.8" fill="#8a5a2b"/><circle cx="-10" cy="10" r="1.6" fill="#8a5a2b"/>
  <path d="M30 -28 L25 -50 L42 -34Z M50 -32 L60 -50 L62 -28Z" fill="#1d1a1c"/>
  <path d="M27 -46 L25 -50 L31 -47Z" fill="#3a3336"/>
  <ellipse cx="46" cy="-14" rx="23" ry="21" fill="#1d1a1c"/>
  <ellipse cx="64" cy="-5" rx="13" ry="10" fill="#2b2629"/>
  <ellipse cx="74" cy="-9" rx="4.5" ry="3.2" fill="#050405"/>
  <path d="M60 2 Q66 5 72 1" stroke="#050405" stroke-width="1.6" fill="none"/>
  <circle cx="41" cy="-17" r="3.4" fill="#e9dcc0"/><circle cx="56" cy="-17" r="3.4" fill="#e9dcc0"/>
  <circle cx="41.8" cy="-16.5" r="1.9" fill="#120d0b"/><circle cx="56.8" cy="-16.5" r="1.9" fill="#120d0b"/>
  <circle cx="39" cy="-25" r="2.7" fill="#8a5a2b"/><circle cx="57" cy="-25" r="2.7" fill="#8a5a2b"/>
  <circle cx="66" cy="-10" r="1.3" fill="#8a5a2b"/><circle cx="70" cy="-4" r="1.2" fill="#8a5a2b"/><circle cx="61" cy="-3" r="1.2" fill="#8a5a2b"/>
  <path d="M34 -28 L45 -22 M63 -28 L52 -22" stroke="#9a6532" stroke-width="2.6" stroke-linecap="round"/>
  ${chapeu(46, -36, .95, 16)}</g>`;
function svgFamilia(idMileide = '') {
  return `<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jorge, Jorginho, Onofre e Mileide de gorro de Natal">
    ${pato(70, 122, 1)}${pato(158, 142, .55)}${onofre(238, 132, .85)}${mileide(312, 140, .95, idMileide)}</svg>`;
}

function svgSala() {
  const enfeites = [[260, 330, '#b3202e'], [312, 352, '#e3b341'], [240, 412, '#7b3f9e'], [300, 430, '#b3202e'], [340, 470, '#e3b341'],
    [228, 500, '#e3b341'], [280, 520, '#7b3f9e'], [330, 550, '#b3202e'], [215, 590, '#b3202e'], [262, 600, '#e3b341'], [360, 600, '#7b3f9e']];
  const luzes = [];
  for (let i = 0; i < 26; i++) {
    const t = i / 25, y = 300 + t * 320, meia = 18 + t * 80, x = 290 + Math.sin(i * 1.7) * meia * .85;
    luzes.push(`<circle class="pisca" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${['#ffe27a', '#ff7a7a', '#9affb0', '#c9a0ff'][i % 4]}" style="animation-delay:${(i * .37 % 2).toFixed(2)}s"/>`);
  }
  return `<svg class="cenario" viewBox="0 0 390 844" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1726"/><stop offset=".75" stop-color="#7a2a36"/></linearGradient>
    <pattern id="papelParede" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0v30" stroke="#fff" stroke-opacity=".045" stroke-width="10"/><circle cx="0" cy="15" r="2.2" fill="#e8c46a" fill-opacity=".2"/><circle cx="30" cy="15" r="2.2" fill="#e8c46a" fill-opacity=".2"/></pattern>
    <linearGradient id="piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a20"/><stop offset="1" stop-color="#3d2012"/></linearGradient>
    <radialGradient id="luzSala" cx=".25" cy=".62" r=".7"><stop offset="0" stop-color="#ffb35a" stop-opacity=".35"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>
    <radialGradient id="tapete" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#7d2c3f"/><stop offset=".72" stop-color="#e3c27a"/><stop offset=".76" stop-color="#7d2c3f"/><stop offset="1" stop-color="#5a1d2c"/></radialGradient>
  </defs>
  <rect width="390" height="640" fill="url(#parede)"/><rect width="390" height="640" fill="url(#papelParede)"/>
  <rect y="540" width="390" height="100" fill="#3e1220" opacity=".55"/><rect y="536" width="390" height="5" fill="#2c0c17" opacity=".7"/>
  <rect y="636" width="390" height="10" fill="#2a160c"/>
  <rect y="646" width="390" height="198" fill="url(#piso)"/>
  <g stroke="#2b160b" stroke-opacity=".5">${[680, 716, 756, 800].map(y => `<path d="M0 ${y}H390"/>`).join('')}</g>
  <ellipse cx="195" cy="770" rx="190" ry="64" fill="url(#tapete)" filter="url(#aquarela)"/>
  <!-- lareira -->
  <g filter="url(#aquarela)">
    <rect x="14" y="390" width="166" height="250" fill="#cbb89b"/>
    ${[[20, 400, 40, 22], [64, 398, 50, 24], [118, 402, 56, 20], [18, 428, 28, 30], [150, 430, 26, 30], [18, 466, 24, 36], [152, 468, 24, 36], [18, 510, 24, 40], [152, 512, 24, 40], [18, 560, 24, 40], [152, 560, 24, 40], [18, 606, 24, 30], [152, 606, 24, 30]]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#b9a586" stroke="#9b876a" stroke-width="1.2"/>`).join('')}
    <path d="M46 640 V500 Q97 442 148 500 V640Z" fill="#1d0f0c"/>
  </g>
  <ellipse cx="97" cy="600" rx="78" ry="60" fill="url(#brilhoFogo)"/>
  <g class="fogo">
    <path class="chama" d="M64 622 Q58 576 80 548 Q80 580 94 590 Q96 556 112 530 Q132 580 130 622Z" fill="#ff7b2e"/>
    <path class="chama c2" d="M76 622 Q72 594 88 572 Q90 596 100 600 Q104 580 114 566 Q124 600 120 622Z" fill="#ffc44d"/>
    <path class="chama c3" d="M88 622 Q86 606 96 594 Q100 608 108 604 Q112 612 110 622Z" fill="#fff0b0"/>
  </g>
  <rect x="56" y="616" width="84" height="14" rx="7" fill="#5a3218" transform="rotate(-5 98 623)"/><rect x="60" y="620" width="80" height="13" rx="6.5" fill="#4a2812" transform="rotate(6 100 626)"/>
  <rect x="2" y="376" width="190" height="18" rx="4" fill="#6b3f22"/><rect x="2" y="390" width="190" height="5" fill="#4a2812"/>
  <path d="M6 388 Q30 404 52 390 T98 390 T144 390 T190 388" stroke="#2f6b3c" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#aquarela)"/>
  ${[20, 44, 70, 96, 122, 148, 174].map((x, i) => `<circle class="pisca" cx="${x}" cy="${396 + (i % 2) * 2}" r="3" fill="${['#ffe27a', '#ff7a7a', '#c9a0ff'][i % 3]}" style="animation-delay:${i * .4}s"/>`).join('')}
  ${[[36, '#a3242f'], [118, '#6b1f3a']].map(([x, c]) => `<g transform="translate(${x} 396)">
      <path d="M0 0 H28 V42 Q28 50 36 54 L46 60 Q56 66 50 76 Q44 84 32 78 L6 66 Q-2 62 0 54Z" fill="${c}" filter="url(#aquarela)"/>
      <rect x="-3" y="-2" width="34" height="13" rx="4" fill="#f6eee0"/>
      <text x="14" y="42" font-family="Cormorant Garamond,serif" font-size="24" font-weight="600" fill="#f6eee0" text-anchor="middle">L</text></g>`).join('')}
  <!-- árvore -->
  <rect x="279" y="600" width="22" height="40" fill="#5a3218"/>
  <path d="M262 628 h56 l-6 18 h-44z" fill="#a3242f"/>
  <g filter="url(#aquarela)">
    <path d="M290 282 L338 372 H242Z" fill="#2f6b3c"/><path d="M290 282 L338 372 H290Z" fill="#245632"/>
    <path d="M290 330 L356 460 H224Z" fill="#2f6b3c"/><path d="M290 330 L356 460 H290Z" fill="#245632"/>
    <path d="M290 404 L372 548 H208Z" fill="#2f6b3c"/><path d="M290 404 L372 548 H290Z" fill="#245632"/>
    <path d="M290 480 L386 620 H194Z" fill="#2f6b3c"/><path d="M290 480 L386 620 H290Z" fill="#245632"/>
  </g>
  <path d="M248 368 Q290 390 334 360 M232 450 Q290 478 350 446 M216 538 Q290 566 366 532 M202 612 Q290 640 380 604" stroke="#e3c27a" stroke-width="2" fill="none" opacity=".7"/>
  ${enfeites.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x - 2}" cy="${y - 2.5}" r="2" fill="#fff" opacity=".6"/>`).join('')}
  ${luzes.join('')}
  <path class="estrela-topo" d="M290 252 l6 14 15 1 -11 10 4 15 -14 -8 -14 8 4 -15 -11 -10 15 -1z" fill="#f3cf62" stroke="#c99a2e"/>
  <rect width="390" height="844" fill="url(#luzSala)"/>
  </svg>`;
}

function svgRua() {
  let est = ''; for (let i = 0; i < 40; i++) est += `<circle cx="${rnd(0, 340).toFixed(0)}" cy="${rnd(0, 110).toFixed(0)}" r="${rnd(.5, 1.4).toFixed(1)}" fill="#fff" opacity="${rnd(.4, 1).toFixed(2)}"/>`;
  return `<svg viewBox="0 0 340 270" role="img" aria-label="Nós dois de costas numa rua à noite, com a Mileide no meio">
  <defs><linearGradient id="ceuRua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0f2e"/><stop offset="1" stop-color="#5a2a5c"/></linearGradient>
  <radialGradient id="poste" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>
  <rect width="340" height="270" fill="url(#ceuRua)"/>${est}
  <circle cx="282" cy="46" r="17" fill="#f6e7bf"/><circle cx="290" cy="42" r="15" fill="#2a1540" opacity=".0"/>
  <path d="M0 150 h40 v-40 h30 v26 h26 v-50 h40 v64 h30 v-30 h36 v44 h34 v-58 h44 v40 h30 v-20 h30 V230 H0Z" fill="#160b1f" filter="url(#aquarela)"/>
  ${[[52, 120], [112, 104], [204, 132], [262, 110]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="10" fill="#f3c86a" opacity=".7"/>`).join('')}
  <rect y="226" width="340" height="44" fill="#2b2033"/><path d="M0 238 H340" stroke="#4a3a52" stroke-dasharray="18 14" stroke-width="3"/>
  <path d="M70 60 L20 240 H150Z" fill="url(#poste)"/>
  <rect x="66" y="60" width="6" height="176" fill="#141014"/><path d="M58 58 h22 l-4 10 h-14z" fill="#2a2228"/><circle cx="69" cy="66" r="4" fill="#ffe8a8"/>
  <ellipse cx="190" cy="236" rx="80" ry="8" fill="#000" opacity=".3"/>
  <!-- ele -->
  <g><rect x="150" y="176" width="13" height="56" rx="5" fill="#1d2433"/><rect x="166" y="176" width="13" height="56" rx="5" fill="#1d2433"/>
  <path d="M146 182 Q144 150 164 146 Q184 150 182 182Z" fill="#33496b"/><circle cx="164" cy="134" r="14" fill="#2a1b14"/></g>
  <!-- ela -->
  <g><rect x="206" y="190" width="10" height="42" rx="4" fill="#2a1820"/><rect x="219" y="190" width="10" height="42" rx="4" fill="#2a1820"/>
  <path d="M200 196 Q198 160 217 156 Q236 160 234 196Z" fill="#7a2a4a"/>
  <path d="M203 150 Q204 130 217 129 Q231 130 232 150 L236 186 Q217 192 199 186Z" fill="#2d1810"/></g>
  <!-- Mileide sentada, de costas -->
  <g><ellipse cx="190" cy="222" rx="14" ry="13" fill="#0f0c10"/><circle cx="190" cy="203" r="10" fill="#0f0c10"/>
  <path d="M182 198 l-3 -12 9 7z M198 198 l3 -12 -9 7z" fill="#0f0c10"/><path d="M200 230 q14 2 12 -10" stroke="#0f0c10" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <path class="coracao-pulsa" d="M190 116 c-6 -8 -18 -2 -10 8 l10 10 10 -10 c8 -10 -4 -16 -10 -8z" fill="#ff5c7a"/>
  </svg>`;
}

const svgAzevinho = `<svg class="azevinho" viewBox="0 0 80 60"><path d="M10 34 q10 -20 30 -14 q-4 6 2 10 q-8 2 -6 10 q-6 -4 -12 2 q-2 -8 -14 -8z" fill="#2f6b3c"/><path d="M70 30 q-10 -20 -30 -12 q4 6 -2 10 q8 2 6 10 q6 -4 12 2 q2 -8 14 -10z" fill="#3b7d48"/><circle cx="38" cy="30" r="5" fill="#b3202e"/><circle cx="46" cy="34" r="5" fill="#c92a38"/><circle cx="40" cy="39" r="5" fill="#a31c2a"/></svg>`;

function svgGuirlanda() {
  let folhas = '';
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2, x = 100 + Math.cos(a) * 70, y = 100 + Math.sin(a) * 70;
    folhas += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="14" ry="7" fill="${i % 2 ? '#2f6b3c' : '#3f8150'}" transform="rotate(${(a * 180 / Math.PI + 60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    if (i % 4 === 0) folhas += `<circle cx="${(100 + Math.cos(a + .1) * 64).toFixed(1)}" cy="${(100 + Math.sin(a + .1) * 64).toFixed(1)}" r="4" fill="#c92a38"/>`;
  }
  return `<svg viewBox="0 0 200 200"><g filter="url(#aquarela)">${folhas}</g>
  <path d="M100 82 c-10 -14 -32 -4 -18 14 l18 18 18 -18 c14 -18 -8 -28 -18 -14z" fill="#b3202e" class="coracao-pulsa"/>
  <path d="M100 168 l-22 -12 q-6 10 4 16z M100 168 l22 -12 q6 10 -4 16z" fill="#a3242f"/><circle cx="100" cy="168" r="6" fill="#c92a38"/></svg>`;
}

/* ================= CASA ================= */
let casaMontada = false;
function montarCasa() {
  if (casaMontada) { atualizarPresentes(); return; }
  casaMontada = true;
  const sala = $('#sala');
  const q = D.casa.portaRetratos;
  sala.innerHTML = `<div class="cena" id="cena">
    ${svgSala()}
    <div class="luzinhas topo"></div>
    <div class="quadro madeira" style="left:5%;top:13%;width:25%;height:15%" data-foto="${q[0]}"><img src="${D.fotos[q[0]].src}" alt=""></div>
    <div class="quadro" style="left:37.5%;top:10.5%;width:25%;height:16.5%" data-foto="${q[1]}"><img src="${D.fotos[q[1]].src}" alt=""></div>
    <div class="quadro madeira" style="left:70%;top:13%;width:25%;height:15%" data-foto="${q[2]}"><img src="${D.fotos[q[2]].src}" alt=""></div>
    <div class="plaquinha" style="left:13%;top:34%">${D.casa.plaquinha}</div>
    <div class="familia-sala" style="position:absolute;left:15%;bottom:1%;width:70%">${svgFamilia('mileideSala')}</div>
    <div class="presentes" id="presentes" style="top:67%;bottom:auto;height:11%"></div>
  </div>`;
  luzinhas($('.luzinhas', sala), 13);
  const balao = $('#balaoMileide');
  $('#cena').appendChild(balao);
  balao.textContent = D.casa.mileideBalao;
  balao.style.cssText = 'right:3%;bottom:17%';
  balao.classList.add('seta-direita');
  $('#mileideSala').addEventListener('click', ev => {
    ev.stopPropagation(); vibrar(15);
    balao.hidden = false; balao.style.animation = 'none'; void balao.offsetWidth; balao.style.animation = '';
    clearTimeout(balao._t); balao._t = setTimeout(() => { balao.hidden = true; }, 4200);
  });
  $('#dicaCasa').textContent = D.casa.dica;
  const box = $('#presentes');
  box.innerHTML = D.casa.presentes.map(p => `
    <button class="presente" data-id="${p.id}" style="--cor:${p.cor};--laco:${p.laco}" aria-label="${p.rotulo}">
      <svg class="laco" viewBox="0 0 60 30"><path d="M30 18 Q10 -6 4 10 Q2 24 30 18Z M30 18 Q50 -6 56 10 Q58 24 30 18Z" fill="${p.laco}" stroke="rgba(0,0,0,.2)"/><circle cx="30" cy="18" r="5" fill="${p.laco}" stroke="rgba(0,0,0,.25)"/></svg>
      <span class="tampa"><span class="fita-v"></span></span>
      <span class="caixa"><span class="fita-v"></span></span>
      <span class="rotulo">${p.rotulo}</span>
    </button>`).join('');
  box.addEventListener('click', ev => { const b = ev.target.closest('.presente'); if (b) clicarPresente(b); });
  atualizarPresentes();
}
function atualizarPresentes() {
  const todos = D.casa.presentes.filter(p => p.id !== 'ultimo').every(p => E.presentes.includes(p.id));
  $$('#presentes .presente').forEach(b => {
    const id = b.dataset.id;
    b.classList.toggle('aberto', E.presentes.includes(id));
    if (id === 'ultimo') {
      let c = $('.cadeado', b);
      if (!todos && !c) { c = document.createElement('span'); c.className = 'cadeado'; c.textContent = '🔒'; b.appendChild(c); }
      if (todos && c) c.remove();
      b.classList.toggle('pronto', todos);
    }
  });
  const faltam = D.casa.presentes.length - E.presentes.length;
  $('#dicaCasa').textContent = E.presentes.length === 0 ? D.casa.dica : todos ? 'agora sim… abra o último 🎁' : `faltam ${faltam} presentes`;
  progresso();
}
function clicarPresente(b) {
  const id = b.dataset.id, p = D.casa.presentes.find(x => x.id === id);
  const todos = D.casa.presentes.filter(x => x.id !== 'ultimo').every(x => E.presentes.includes(x.id));
  b.classList.remove('balancar'); void b.offsetWidth; b.classList.add('balancar');
  if (id === 'ultimo' && !todos) {
    const bal = $('#balaoMileide');
    $('#dicaCasa').textContent = p.trancado;
    vibrar(10);
    return;
  }
  vibrar(35);
  setTimeout(() => {
    if (!E.presentes.includes(id)) E.presentes.push(id);
    salvar(); atualizarPresentes();
    if (id === 'ultimo') return apagarLuzes();
    abrirCartao(id, p);
  }, reduz ? 50 : 750);
}

/* ---------- cartões ---------- */
let tickModal = null;
function fecharModal() { $('#modal').hidden = true; $('#modalCaixa').innerHTML = ''; tickModal = null; }
$('#modal').addEventListener('click', ev => { if (ev.target.id === 'modal') fecharModal(); });
function abrirCartao(id, p) {
  const caixa = $('#modalCaixa');
  let html = '';
  if (id === 'comeco') {
    html = `<div class="cartao"><h2>${p.rotulo}</h2><div style="width:78%;margin:14px auto 8px">${polaroid(p.foto, { legenda: p.legenda, r: -2 })}</div>
      <p>${p.texto}</p><button class="btn" data-guardar>Guardar</button></div>`;
  } else if (id === 'vales') {
    html = `<div class="vales-wrap"><div id="valeAtual"></div>
      <div class="vales-nav"><button id="valeAnt" aria-label="Vale anterior">‹</button><span id="valeNum"></span><button id="valeProx" aria-label="Próximo vale">›</button></div>
      <div style="text-align:center"><button class="btn" data-guardar>Guardar</button></div></div>`;
  } else if (id === 'carta') {
    const ps = D.carta.map((t, i) => i === 0 ? `<p class="manuscrito" style="font-size:28px;color:var(--vinho)">${t}</p>` : `<p>${t}</p>`).join('');
    html = `<div class="cartao carta">${svgAzevinho}${ps}<p class="assin">${D.assinatura}</p>
      <div style="text-align:center"><button class="btn" data-guardar>Guardar a carta</button></div></div>`;
  } else if (id === 'contador') {
    html = `<div class="cartao"><div class="guirlanda">${svgGuirlanda()}</div>
      <p class="manuscrito" style="font-size:25px;color:var(--vinho);margin:0">${D.contador.titulo}</p>
      <div class="contador-grande" id="cg"></div>
      <p class="contador-peq">${D.contador.segundo}: <span id="cp"></span></p>
      <p style="font-style:italic;margin-top:12px">${D.contador.frase}</p>
      <button class="btn" data-guardar>Guardar</button></div>`;
  }
  caixa.innerHTML = html;
  $('#modal').hidden = false;
  caixa.scrollTop = 0;
  $$('[data-guardar]', caixa).forEach(b => b.addEventListener('click', fecharModal));
  if (id === 'vales') {
    let i = 0;
    const mostra = () => {
      const v = D.vales[i];
      $('#valeAtual').innerHTML = `<div class="vale"><div class="borda">
        <div class="topo"><span>Natal de 2026</span><span>Nº ${String(i + 1).padStart(2, '0')}</span></div>
        <p class="vale-titulo">vale</p><p class="vale-grande">${v.titulo}</p><p class="det">${v.detalhe}</p>
        <div class="para"><span>PARA: <b>${D.apelido}</b></span><span>DE: <b>${D.eu}</b></span></div>
        <div class="faixa">VÁLIDO PARA SEMPRE</div>
        <div class="carimbo">válido<br>♥<br>L+L</div>
        <p class="print">${D.valeRodape}</p></div></div>`;
      $('#valeNum').textContent = `${i + 1} de ${D.vales.length}`;
      $('#valeAnt').disabled = i === 0; $('#valeProx').disabled = i === D.vales.length - 1;
      $('#valeAnt').style.opacity = i === 0 ? .3 : 1; $('#valeProx').style.opacity = i === D.vales.length - 1 ? .3 : 1;
    };
    $('#valeAnt').onclick = () => { if (i > 0) { i--; mostra(); } };
    $('#valeProx').onclick = () => { if (i < D.vales.length - 1) { i++; mostra(); vibrar(10); } };
    let x0 = null;
    $('#valeAtual').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    $('#valeAtual').addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (dx < -40) $('#valeProx').onclick(); if (dx > 40) $('#valeAnt').onclick(); x0 = null; });
    mostra();
  }
  if (id === 'contador') {
    const t0 = Date.parse(D.datas.namoro), t1 = Date.parse(D.datas.conversa);
    tickModal = () => {
      const d = partes(Date.now() - t0);
      $('#cg').innerHTML = [['dias', d.d], ['horas', d.h], ['min', d.m], ['seg', d.s]].map(([n, v]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${n}</small></div>`).join('');
      const c = partes(Date.now() - t1);
      $('#cp').textContent = `${c.d} dias, ${c.h}h ${String(c.m).padStart(2, '0')}min ${String(c.s).padStart(2, '0')}s`;
    };
    tickModal();
  }
}
function partes(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }; }

function apagarLuzes() {
  $('#sala').classList.add('escura');
  $('#apagarLuzes').classList.add('on');
  $('#dicaCasa').textContent = '';
  E.etapa = 'album'; E.pagina = 0; salvar();
  setTimeout(() => { montarAlbum(); mostrar('album'); irPara(0, 0, true); }, reduz ? 300 : 5200);
}

/* ================= ÁLBUM: PÁGINAS ================= */
const A = D.album;
function svgRelogio() {
  const rom = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  let t = '';
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 76 : 72; t += `<line x1="${100 + Math.sin(a) * r1}" y1="${100 - Math.cos(a) * r1}" x2="${100 + Math.sin(a) * 79}" y2="${100 - Math.cos(a) * 79}" stroke="#5a4330" stroke-width="${i % 5 ? .8 : 2}"/>`; }
  rom.forEach((n, i) => { const a = i * 30 * Math.PI / 180; t += `<text x="${100 + Math.sin(a) * 61}" y="${100 - Math.cos(a) * 61 + 5}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="14" font-weight="600" fill="#3a2a1d">${n}</text>`; });
  return `<svg class="relogio" viewBox="0 0 200 200" aria-hidden="true">
    <defs><linearGradient id="ouroRel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dc95"/><stop offset=".5" stop-color="#a87d2b"/><stop offset="1" stop-color="#f1d68e"/></linearGradient></defs>
    <circle cx="100" cy="100" r="98" fill="#6b3f22"/><circle cx="100" cy="100" r="90" fill="url(#ouroRel)"/><circle cx="100" cy="100" r="82" fill="#fbf4e2"/>
    ${t}<text x="100" y="130" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="8.5" letter-spacing="1" fill="#6b1f3a">07 · 12 · 2026</text>
    <path d="M100 74 c-3 -5 -10 -1 -6 4 l6 6 6 -6 c4 -5 -3 -9 -6 -4z" fill="#a3242f" opacity=".7"/>
    <g class="ponteiro" data-p="h"><path d="M97 104 L100 52 L103 104Z" fill="#2a1d14"/></g>
    <g class="ponteiro" data-p="m"><path d="M98 106 L100 32 L102 106Z" fill="#2a1d14"/></g>
    <g class="ponteiro" data-p="s"><path d="M99.4 116 L100 26 L100.6 116Z" fill="#a3242f"/><circle cx="100" cy="30" r="3" fill="none" stroke="#a3242f"/></g>
    <circle cx="100" cy="100" r="5" fill="#c9a24a" stroke="#6b3f22"/></svg>`;
}
function svgGlobo() {
  let pontos = '';
  for (let i = 0; i < 90; i++) {
    const a = rnd(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 112, x = 135 + Math.cos(a) * r, y = 135 + Math.sin(a) * r;
    pontos += `<circle class="ponto" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rnd(.8, 1.8).toFixed(1)}" fill="#ffe7a6" style="--d:${rnd(1, 3).toFixed(1)}s;animation-delay:${rnd(0, 3).toFixed(1)}s"/>`;
  }
  return `<svg class="globo" viewBox="0 0 270 270" aria-hidden="true">
    <defs><radialGradient id="mar" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a6fb0"/><stop offset=".6" stop-color="#2d2a6a"/><stop offset="1" stop-color="#1a1238"/></radialGradient></defs>
    <circle cx="135" cy="135" r="120" fill="url(#mar)"/>
    <g fill="#3e6b4f" opacity=".7" filter="url(#aquarela)"><path d="M70 70 q30 -20 50 0 q10 30 -10 40 q-20 10 -30 30 q-20 -10 -16 -40z"/><path d="M128 150 q24 -10 34 8 q6 30 -14 56 q-14 -16 -20 -34 q-6 -18 0 -30z"/><path d="M170 70 q40 -6 56 24 q-10 20 -40 14 q-24 -10 -16 -38z"/></g>
    <g fill="none" stroke="#c7b8ff" stroke-opacity=".25"><ellipse cx="135" cy="135" rx="120" ry="40"/><ellipse cx="135" cy="135" rx="120" ry="85"/><ellipse cx="135" cy="135" rx="40" ry="120"/><ellipse cx="135" cy="135" rx="85" ry="120"/><path d="M15 135h240M135 15v240"/></g>
    ${pontos}
    <path class="linha-amor" d="M136 176 Q146 160 156 172" stroke="#ff8fb0" stroke-width="2.5" fill="none"/>
    <circle class="nos" cx="136" cy="176" r="5" fill="#ffd56b" style="animation-delay:.6s"/><circle class="nos" cx="156" cy="172" r="5" fill="#ffd56b" style="animation-delay:1.1s"/>
    <path class="nos" d="M146 156 c-3 -5 -10 -1 -6 4 l6 6 6 -6 c4 -5 -3 -9 -6 -4z" fill="#ff5c7a" style="animation-delay:3.6s"/>
    <text class="nos" x="146" y="198" text-anchor="middle" font-family="Caveat,cursive" font-size="17" fill="#fff3d0" style="animation-delay:4s">Ponte Nova</text>
    <circle cx="135" cy="135" r="120" fill="none" stroke="#c9a24a" stroke-width="2"/></svg>`;
}
function svgPote() {
  const cores = ['#fde7a7', '#f9c6d0', '#c9e4c5', '#cfd8f6', '#f6d2b8', '#e3cdf3'];
  let b = '';
  for (let i = 0; i < 22; i++) b += `<rect x="${rnd(48, 150).toFixed(0)}" y="${rnd(100, 210).toFixed(0)}" width="${rnd(22, 30).toFixed(0)}" height="9" rx="4" fill="${cores[i % 6]}" stroke="rgba(0,0,0,.12)" transform="rotate(${rnd(-50, 50).toFixed(0)} 105 160)"/>`;
  return `<svg class="pote" viewBox="0 0 210 250" role="button" aria-label="Pegar um bilhete">
    <rect x="62" y="8" width="86" height="26" rx="6" fill="#c9a24a"/><rect x="62" y="14" width="86" height="6" fill="#a3242f"/>
    <path d="M58 38 h94 q12 0 12 12 v8 q22 22 22 60 v96 q0 26 -26 26 h-110 q-26 0 -26 -26 v-96 q0 -38 22 -60 v-8 q0 -12 12 -12z" fill="rgba(220,235,245,.4)" stroke="#9fb4c2" stroke-width="3"/>
    <clipPath id="clipPote"><path d="M58 40 h94 q10 0 10 10 v8 q22 22 22 60 v96 q0 24 -24 24 h-110 q-24 0 -24 -24 v-96 q0 -38 22 -60 v-8 q0 -10 10 -10z"/></clipPath>
    <g clip-path="url(#clipPote)">${b}</g>
    <path d="M40 120 q4 -30 22 -48" stroke="#fff" stroke-width="6" opacity=".5" fill="none" stroke-linecap="round"/>
    <rect x="70" y="140" width="70" height="34" rx="4" fill="#fbf3e2" stroke="#c9a24a"/><text x="105" y="162" text-anchor="middle" font-family="Caveat,cursive" font-size="16" fill="#6b1f3a">motivos ♥</text></svg>`;
}
const svgLapis = `<svg class="lapis" viewBox="0 0 60 60"><g transform="rotate(35 30 30)"><rect x="24" y="0" width="12" height="40" fill="#e8b23a"/><rect x="24" y="0" width="12" height="6" fill="#e48a9a"/><rect x="24" y="6" width="12" height="3" fill="#b0b0b0"/><path d="M24 40 L30 54 L36 40Z" fill="#f1d7a8"/><path d="M28.5 50 L30 54 L31.5 50Z" fill="#333"/></g></svg>`;
const svgCapelo = `<svg class="capelo" viewBox="0 0 70 56"><path d="M35 4 L68 18 L35 32 L2 18Z" fill="#1d1a1f"/><path d="M16 24 v14 q19 10 38 0 v-14 l-19 8z" fill="#2b272e"/><path d="M35 18 L58 24 V40" stroke="#e8c46a" stroke-width="2" fill="none"/><circle cx="58" cy="42" r="3.5" fill="#e8c46a"/></svg>`;
function camisa(tipo) {
  const forma = 'M30 8 L8 24 L20 46 L32 40 V104 H78 V40 L90 46 L102 24 L80 8 Q68 18 55 18 Q42 18 30 8Z';
  if (tipo === 'galo') {
    let l = ''; for (let x = 8; x < 104; x += 14) l += `<rect x="${x}" y="0" width="7" height="110" fill="#111"/>`;
    return `<svg class="camisa galo" viewBox="0 0 110 120"><clipPath id="cGalo"><path d="${forma}"/></clipPath><path d="${forma}" fill="#fbfbfb"/><g clip-path="url(#cGalo)">${l}</g><path d="${forma}" fill="none" stroke="#333" stroke-width="2"/><text x="55" y="118" text-anchor="middle" font-family="Caveat" font-size="14" fill="#fff">Lívia</text></svg>`;
  }
  const est = [[55, 40], [55, 72], [42, 56], [68, 56], [62, 64]].map(([x, y], i) => `<path transform="translate(${x} ${y}) scale(${i === 4 ? .5 : .8})" d="M0 -7 L2 -2 7 -2 3 1 5 7 0 3 -5 7 -3 1 -7 -2 -2 -2Z" fill="#fff"/>`).join('');
  return `<svg class="camisa raposa" viewBox="0 0 110 120"><path d="${forma}" fill="#1f4ea8" stroke="#123176" stroke-width="2"/>${est}<text x="55" y="118" text-anchor="middle" font-family="Caveat" font-size="14" fill="#fff">Luiz</text></svg>`;
}
function svgEstante() {
  return `<svg viewBox="0 0 400 230" aria-hidden="true">
    <rect x="0" y="0" width="400" height="230" fill="#efe2c6" opacity="0"/>
    <g transform="translate(0 18)">${svgFamilia().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>
    <rect x="4" y="190" width="392" height="16" rx="3" fill="#7b4a2a"/><rect x="4" y="204" width="392" height="6" fill="#4b2a17"/>
    <path d="M40 210 v18 M360 210 v18" stroke="#4b2a17" stroke-width="8"/>
    <path d="M10 184 q40 8 80 0 t80 0 t80 0 t80 0 t60 0" stroke="#2f6b3c" stroke-width="6" fill="none" filter="url(#aquarela)"/>
    ${[30, 90, 150, 210, 270, 330, 380].map((x, i) => `<circle class="pisca" cx="${x}" cy="${186 + (i % 2) * 3}" r="3.2" fill="${['#ffe27a', '#ff7a7a', '#c9a0ff'][i % 3]}" style="animation-delay:${i * .3}s"/>`).join('')}
  </svg>`;
}
function svgCoracaoEstrelas() {
  let pts = [], lin = '';
  const N = 34;
  for (let i = 0; i < N; i++) {
    const t = i / N * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([160 + x * 8.6, 140 - y * 8.6]);
  }
  pts.forEach((p, i) => { const q = pts[(i + 1) % N]; lin += `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="#e8c46a" stroke-opacity=".35" stroke-width="1"/>`; });
  const est = pts.map(([x, y], i) => { const s = i % 3 ? 3 : 5; return `<path class="pisca" style="animation-delay:${(i * .23 % 2).toFixed(2)}s" d="M${x} ${y - s * 2} L${x + s * .5} ${y - s * .5} L${x + s * 2} ${y} L${x + s * .5} ${y + s * .5} L${x} ${y + s * 2} L${x - s * .5} ${y + s * .5} L${x - s * 2} ${y} L${x - s * .5} ${y - s * .5}Z" fill="#ffe29a"/>`; }).join('');
  return `<svg viewBox="0 0 320 300" aria-hidden="true"><defs><radialGradient id="brCor"><stop offset="0" stop-color="#e8c46a" stop-opacity=".25"/><stop offset="1" stop-color="#e8c46a" stop-opacity="0"/></radialGradient></defs><ellipse cx="160" cy="150" rx="150" ry="130" fill="url(#brCor)"/>${lin}${est}</svg>`;
}

/* ---------- céu real (astronomy-engine) ---------- */
const ESTRELAS = {
  Sirius: [6.752, -16.716, -1.46], Canopus: [6.399, -52.696, -.74], Arcturus: [14.261, 19.182, -.05], RigilKent: [14.660, -60.834, -.27], Vega: [18.616, 38.784, .03],
  Capella: [5.278, 45.998, .08], Rigel: [5.242, -8.202, .13], Procyon: [7.655, 5.225, .34], Achernar: [1.629, -57.237, .46], Betelgeuse: [5.919, 7.407, .5],
  Hadar: [14.064, -60.373, .61], Altair: [19.846, 8.868, .77], Acrux: [12.443, -63.099, .77], Aldebaran: [4.599, 16.509, .85], Antares: [16.490, -26.432, 1.06],
  Spica: [13.420, -11.161, .98], Pollux: [7.755, 28.026, 1.14], Fomalhaut: [22.961, -29.622, 1.16], Deneb: [20.690, 45.280, 1.25], Mimosa: [12.795, -59.689, 1.25],
  Regulus: [10.139, 11.967, 1.35], Adhara: [6.977, -28.972, 1.5], Castor: [7.577, 31.888, 1.58], Gacrux: [12.519, -57.113, 1.63], Shaula: [17.560, -37.104, 1.62],
  Bellatrix: [5.419, 6.350, 1.64], Alnilam: [5.604, -1.202, 1.69], Alnitak: [5.679, -1.943, 1.77], Mintaka: [5.533, -.299, 2.2], Saiph: [5.796, -9.670, 2.06],
  DeltaCru: [12.252, -58.749, 2.8], Sargas: [17.622, -42.998, 1.86], KausAust: [18.403, -34.385, 1.85], Nunki: [18.921, -26.297, 2.05], Ascella: [19.043, -29.880, 2.6],
  KausMed: [18.350, -29.828, 2.7], KausBor: [18.466, -25.422, 2.8], Alnasl: [18.097, -30.424, 2.98], TauSgr: [19.116, -27.671, 3.3], PhiSgr: [18.761, -26.991, 3.2],
  Dschubba: [16.006, -22.622, 2.3], Acrab: [16.091, -19.806, 2.6], PiSco: [15.981, -26.114, 2.9], SigSco: [16.353, -25.593, 2.9], TauSco: [16.598, -28.216, 2.8],
  EpsSco: [16.836, -34.293, 2.3], MuSco: [16.864, -38.047, 3.0], ZetaSco: [16.910, -42.362, 3.6], EtaSco: [17.202, -43.239, 3.3], IotaSco: [17.793, -40.127, 3.0],
  KapSco: [17.708, -39.030, 2.4], Lesath: [17.513, -37.296, 2.7], Mirzam: [6.378, -17.956, 1.98], Wezen: [7.140, -26.393, 1.83], Aludra: [7.402, -29.303, 2.45],
  Alphard: [9.460, -8.659, 2.0], Denebola: [11.818, 14.572, 2.1], Algieba: [10.333, 19.842, 2.0], Zosma: [11.235, 20.524, 2.6], Alcyone: [3.791, 24.105, 2.9],
  Elnath: [5.438, 28.608, 1.65], Peacock: [20.427, -56.735, 1.94], Alnair: [22.137, -46.961, 1.7], Miaplacidus: [9.220, -69.717, 1.68], Avior: [8.375, -59.510, 1.86],
  Suhail: [9.133, -43.433, 2.2], Menkent: [14.111, -36.370, 2.06], Atria: [16.811, -69.028, 1.9], Mirfak: [3.405, 49.861, 1.8], Markab: [23.079, 15.205, 2.5],
  Scheat: [23.063, 28.083, 2.4], Algenib: [.220, 15.184, 2.8], Alpheratz: [.140, 29.091, 2.1], Diphda: [.727, -17.987, 2.0], Hamal: [2.120, 23.463, 2.0]
};
const LINHAS = [
  ['Betelgeuse', 'Bellatrix'], ['Betelgeuse', 'Alnitak'], ['Bellatrix', 'Mintaka'], ['Mintaka', 'Alnilam'], ['Alnilam', 'Alnitak'], ['Alnitak', 'Saiph'], ['Mintaka', 'Rigel'],
  ['Acrux', 'Gacrux'], ['Mimosa', 'DeltaCru'], ['RigilKent', 'Hadar'],
  ['Acrab', 'Dschubba'], ['Dschubba', 'PiSco'], ['Dschubba', 'SigSco'], ['SigSco', 'Antares'], ['Antares', 'TauSco'], ['TauSco', 'EpsSco'], ['EpsSco', 'MuSco'], ['MuSco', 'ZetaSco'],
  ['ZetaSco', 'EtaSco'], ['EtaSco', 'Sargas'], ['Sargas', 'IotaSco'], ['IotaSco', 'KapSco'], ['KapSco', 'Shaula'], ['Shaula', 'Lesath'],
  ['KausAust', 'KausMed'], ['KausMed', 'KausBor'], ['KausBor', 'PhiSgr'], ['PhiSgr', 'Nunki'], ['Nunki', 'TauSgr'], ['TauSgr', 'Ascella'], ['Ascella', 'KausAust'], ['Ascella', 'PhiSgr'], ['KausMed', 'Alnasl'], ['Alnasl', 'KausAust'],
  ['Sirius', 'Mirzam'], ['Sirius', 'Adhara'], ['Adhara', 'Wezen'], ['Wezen', 'Aludra'], ['Wezen', 'Sirius'],
  ['Regulus', 'Algieba'], ['Algieba', 'Zosma'], ['Zosma', 'Denebola'], ['Regulus', 'Denebola'],
  ['Markab', 'Scheat'], ['Scheat', 'Alpheratz'], ['Alpheratz', 'Algenib'], ['Algenib', 'Markab'], ['Castor', 'Pollux']
];
const ROTULOS = { Acrux: 'Cruzeiro do Sul', Betelgeuse: 'Órion', Antares: 'Escorpião', Sirius: 'Sirius', KausAust: 'Sagitário', Regulus: 'Leão' };
function nomeFase(a) {
  if (a < 10 || a > 350) return 'lua nova'; if (a < 80) return 'crescente'; if (a < 100) return 'quarto crescente'; if (a < 170) return 'crescente gibosa';
  if (a < 190) return 'lua cheia'; if (a < 260) return 'minguante gibosa'; if (a < 280) return 'quarto minguante'; return 'minguante';
}
function pathLua(cx, cy, R, frac, angulo) {
  // lado iluminado: no hemisfério sul, a lua crescente aparece iluminada à esquerda
  const crescente = angulo < 180;
  const rx = R * Math.abs(1 - 2 * frac);
  const inner = frac < .5 ? 0 : 1;
  const d = `M${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx} ${cy + R} A${rx.toFixed(2)} ${R} 0 0 ${inner} ${cx} ${cy - R}Z`;
  const espelho = crescente ? `transform="translate(${2 * cx} 0) scale(-1 1)"` : '';
  return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#3a3352"/><path d="${d}" fill="#f8ecc4" ${espelho}/>`;
}
function desenharCeu(alvo, info, quando) {
  const C = 160, R = 150, rad = Math.PI / 180;
  let s = `<defs><radialGradient id="gCeu"><stop offset="0" stop-color="#2d1d52"/><stop offset="1" stop-color="#120a26"/></radialGradient></defs>
    <circle cx="${C}" cy="${C}" r="${R + 2}" fill="url(#gCeu)" stroke="#c9a24a" stroke-opacity=".6"/>`;
  let semente = 7; const aleat = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 140; i++) { const a = aleat() * 6.283, r = Math.sqrt(aleat()) * R; s += `<circle cx="${(C + Math.cos(a) * r).toFixed(1)}" cy="${(C + Math.sin(a) * r).toFixed(1)}" r="${(aleat() * .7 + .2).toFixed(2)}" fill="#fff" opacity="${(aleat() * .5 + .15).toFixed(2)}"/>`; }
  s += `<g font-family="Cormorant Garamond,serif" font-size="13" fill="#c9b6d8" text-anchor="middle"><text x="${C}" y="20">N</text><text x="${C}" y="${C * 2 - 8}">S</text><text x="14" y="${C + 4}">L</text><text x="${C * 2 - 14}" y="${C + 4}">O</text></g>`;
  if (!window.Astronomy) {
    alvo.innerHTML = s; info.textContent = 'o céu daquela noite ✨'; return;
  }
  const Ast = window.Astronomy;
  const obs = new Ast.Observer(D.local.lat, D.local.lon, 400);
  const proj = (alt, az) => { if (alt < -.5) return null; const r = R * Math.tan((90 - alt) * rad / 2); return [C - r * Math.sin(az * rad), C - r * Math.cos(az * rad)]; };
  const pos = {};
  for (const [n, [ra, dec, mag]] of Object.entries(ESTRELAS)) {
    const h = Ast.Horizon(quando, obs, ra, dec, 'normal');
    const p = proj(h.altitude, h.azimuth); if (p) pos[n] = [p[0], p[1], mag];
  }
  for (const [a, b] of LINHAS) if (pos[a] && pos[b]) s += `<line x1="${pos[a][0].toFixed(1)}" y1="${pos[a][1].toFixed(1)}" x2="${pos[b][0].toFixed(1)}" y2="${pos[b][1].toFixed(1)}" stroke="#bfa8ff" stroke-opacity=".38" stroke-width=".9"/>`;
  for (const [n, [x, y, mag]] of Object.entries(pos)) {
    const r = Math.max(.9, 3 - mag * .75);
    s += `<circle class="pisca" style="animation-delay:${(x % 3).toFixed(1)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff6dc"/>`;
    if (ROTULOS[n]) s += `<text x="${(x + 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" font-family="Caveat,cursive" font-size="13" fill="#e6cf95" opacity=".85">${ROTULOS[n]}</text>`;
  }
  for (const [corpo, nome, cor] of [['Venus', 'Vênus', '#fff2b0'], ['Jupiter', 'Júpiter', '#ffe1b0'], ['Mars', 'Marte', '#ff9c7a'], ['Saturn', 'Saturno', '#f1dca0']]) {
    try {
      const eq = Ast.Equator(corpo, quando, obs, true, true), h = Ast.Horizon(quando, obs, eq.ra, eq.dec, 'normal'), p = proj(h.altitude, h.azimuth);
      if (p) s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="${cor}"/><text x="${(p[0] + 5).toFixed(1)}" y="${(p[1] + 12).toFixed(1)}" font-family="Caveat,cursive" font-size="12" fill="${cor}">${nome}</text>`;
    } catch (e) {}
  }
  const ang = Ast.MoonPhase(quando);
  const frac = Ast.Illumination('Moon', quando).phase_fraction;
  const eqL = Ast.Equator('Moon', quando, obs, true, true), hL = Ast.Horizon(quando, obs, eqL.ra, eqL.dec, 'normal'), pL = proj(hL.altitude, hL.azimuth);
  if (pL) s += `<circle cx="${pL[0].toFixed(1)}" cy="${pL[1].toFixed(1)}" r="22" fill="#f8ecc4" opacity=".12"/>` + pathLua(+pL[0].toFixed(1), +pL[1].toFixed(1), 11, frac, ang);
  else s += `<g opacity=".9">${pathLua(290, 290, 12, frac, ang)}</g><text x="290" y="318" text-anchor="middle" font-family="Caveat,cursive" font-size="11" fill="#c9b6d8">abaixo do horizonte</text>`;
  alvo.innerHTML = s;
  info.textContent = `Lua ${Math.round(frac * 100)}% iluminada · ${nomeFase(ang)}${pL ? '' : ' (ainda abaixo do horizonte)'}`;
}

/* ---------- definição das 27 páginas ---------- */
function definirPaginas() {
  const P = [];
  const add = (titulo, cls, html, extra = {}) => P.push(Object.assign({ titulo, cls, html }, extra));

  add('Capa', 'capa', `<div class="moldura-capa"><p class="ornamento">❦</p><h1>${A.capa.titulo}</h1><p class="sub">${A.capa.sub}</p><p class="ornamento">✦ 2026 ✦</p></div>`);

  add('Sumário', '', () => `<h2 class="pag-titulo">Sumário</h2><ol class="sumario">${PAGINAS.map((p, i) => `<li data-ir="${i}" class="${i <= E.maxPagina ? 'visto' : ''}"><span>${p.titulo}</span><b>${i + 1}</b></li>`).join('')}</ol>
    <p class="sumario-frase">${A.sumarioFrase}</p>`, {
    enter(el) { $$('[data-ir]', el).forEach(li => { li.classList.toggle('visto', +li.dataset.ir <= E.maxPagina); li.onclick = () => { const i = +li.dataset.ir; if (i <= E.maxPagina && i !== atual) irPara(i, i > atual ? 1 : -1); }; }); }
  });

  add('Juntos há', '', `<h2 class="pag-titulo">Juntos há</h2>${svgRelogio()}<div class="tempo-juntos" id="tj"></div><p class="pag-texto">${A.juntosFrase}</p>`, {
    enter(el) { $$('.ponteiro', el).forEach(p => { p.style.transition = 'none'; p.style.transform = 'rotate(0deg)'; }); setTimeout(() => { $$('.ponteiro', el).forEach(p => p.style.transition = 'transform 2.5s cubic-bezier(.3,1.2,.5,1)'); this.tick(el, true); }, 300); this._vol = 0; setTimeout(() => $$('.ponteiro', el).forEach(p => p.style.transition = 'none'), 3000); this.tick(el); },
    tick(el, giro) {
      const now = new Date(Date.now() - 3 * 3600e3);
      const h = now.getUTCHours() % 12, m = now.getUTCMinutes(), s = now.getUTCSeconds();
      if (giro) this._vol = 720; const vol = this._vol || 0;
      const set = (k, deg) => { const p = $(`[data-p="${k}"]`, el); if (p && (giro || p.style.transition !== 'none')) p.style.transform = `rotate(${deg + vol}deg)`; };
      set('h', h * 30 + m * .5); set('m', m * 6); set('s', s * 6);
      const d = partes(Date.now() - Date.parse(D.datas.namoro));
      $('#tj', el).innerHTML = [['dias', d.d], ['horas', d.h], ['min', d.m], ['seg', d.s]].map(([n, v]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${n}</small></div>`).join('');
    }
  });

  add('Entre 8 bilhões', 'noite', `<h2 class="pag-titulo">Entre 8 bilhões</h2>${svgGlobo()}<p class="pag-texto">${A.bilhoes}</p>`, {
    enter(el) { const g = $('svg.globo', el); const n = g.cloneNode(true); g.replaceWith(n); }
  });

  add('Onde tudo começou', '', `<h2 class="pag-titulo">Onde tudo começou</h2><p class="pag-data">21 · 06 · 2026</p>
    <div class="celular"><div class="cab">hoje · 21:00</div><div class="tela-cel" id="telaCel"></div></div><p class="pag-texto">${A.conversaTexto}</p>`, {
    async enter(el) {
      const tela = $('#telaCel', el); tela.innerHTML = ''; const meu = (this._run = (this._run || 0) + 1);
      for (const b of A.conversaBalões) {
        const dig = document.createElement('div'); dig.className = 'digitando'; dig.textContent = '•••';
        if (b.de === 'ela') { tela.appendChild(dig); await espera(1100); dig.remove(); } else await espera(900);
        if (meu !== this._run) return;
        const d = document.createElement('div'); d.className = `bolha ${b.de}`; d.textContent = b.t; tela.appendChild(d);
        requestAnimationFrame(() => d.classList.add('v'));
      }
    }
  });

  add('O primeiro selinho', 'noite', `<h2 class="pag-titulo">O primeiro selinho</h2><p class="pag-data">01 · 07 · 2026</p><div class="ilustra">${svgRua()}</div><p class="pag-texto">${A.selinhoTexto}</p>`);

  add('Na janela', '', `<h2 class="pag-titulo">Na janela</h2><p class="pag-data">29 · 07 · 2026</p>
    <div class="par-polaroids">${polaroid('01', { r: -3 })}${polaroid('02', { r: 3.5 })}</div><p class="pag-texto">${A.janelaTexto}</p>`);

  add('A lua daquela noite', 'noite', `<h2 class="pag-titulo">A lua daquela noite</h2><p class="pag-data">o céu de ${D.local.nome}</p>
    <div class="ceu-abas">${A.ceus.map((c, i) => `<button data-ceu="${i}">${c.aba}</button>`).join('')}</div>
    <div class="ceu"><svg viewBox="0 0 320 320" id="ceuSvg" role="img" aria-label="Céu de Ponte Nova"></svg></div>
    <p class="ceu-info" id="ceuInfo"></p><p class="ceu-legenda" id="ceuLeg"></p><p class="pag-texto">${A.luaTexto}</p>`, {
    enter(el) {
      if (!this._i && this._i !== 0) this._i = 0;
      $$('[data-ceu]', el).forEach(b => b.onclick = () => { this._i = +b.dataset.ceu; this.desenha(el); });
      this.desenha(el);
    },
    desenha(el) {
      const c = A.ceus[this._i];
      $$('[data-ceu]', el).forEach(b => b.classList.toggle('ativa', +b.dataset.ceu === this._i));
      const quando = c.data === 'agora' ? new Date() : new Date(c.data);
      desenharCeu($('#ceuSvg', el), $('#ceuInfo', el), quando);
      $('#ceuLeg', el).textContent = c.data === 'agora' ? `${c.legenda} · ${quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })}` : c.legenda;
    },
    tick(el) { this._t = (this._t || 0) + 1; if (A.ceus[this._i] && A.ceus[this._i].data === 'agora' && this._t % 30 === 0) this.desenha(el); }
  });

  add('Nossa jornada', '', () => {
    const cores = ['#ffd56b', '#ff7a7a', '#9affb0', '#c9a0ff'];
    const itens = A.jornada.map((j, i) => {
      if (j.vazia) return `<div class="item"><figure class="polaroid vazia sem-fita" style="--r:2deg"><div class="vazio">♡</div><figcaption>${j.legenda}</figcaption></figure></div>`;
      if (j.destaque) return `<div class="item" style="width:74%">${svgCapelo}${polaroid(j.foto, { legenda: j.legenda, data: j.data, cls: 'dourada sem-fita', r: -1.5 })}<p class="destaque-texto">${j.texto}</p></div>`;
      return `<div class="item">${polaroid(j.foto, { legenda: j.legenda, data: j.data, r: (i % 2 ? 3 : -3) })}</div>`;
    }).join('');
    return `<h2 class="pag-titulo">Nossa jornada</h2><p class="dica-arrastar">arraste para o lado →</p>
      <div class="varal" data-noswipe>${itens}</div>`;
  }, {
    enter(el) {
      const v = $('.varal', el); v.style.setProperty('--w', v.scrollWidth + 'px');
      if (!$('.luz', v)) { const cores = ['#ffd56b', '#ff7a7a', '#9affb0', '#c9a0ff']; for (let x = 20; x < v.scrollWidth; x += 46) { const l = document.createElement('i'); l.className = 'luz'; l.style.cssText = `left:${x}px;--c:${cores[(x / 46 | 0) % 4]};animation-delay:${(x % 7) / 4}s`; v.appendChild(l); } }
    }
  });

  add('Cabine do dia do sim', '', `<h2 class="pag-titulo">Cabine de fotos</h2><p class="pag-data">o dia do sim</p>
    <div class="cabine"><div class="sanefa"></div><div class="tiras">${A.cabine.tiras.map((t, i) => `<div class="tira" style="--r:${i ? 2.5 : -2.5}deg">${t.map(id => imgFoto(id)).join('')}<span class="carimbo-data">${A.cabine.carimbo}</span></div>`).join('')}</div>
    <div class="cortina e"></div><div class="cortina d"></div><div class="selo-cabine">${A.cabine.carimbo}</div></div>`, {
    enter(el) { $$('.cortina', el).forEach(c => { c.style.transition = 'none'; c.style.transform = 'scaleX(1)'; void c.offsetWidth; c.style.transition = ''; c.style.transform = ''; }); }
  });

  add('Está no dicionário', '', () => {
    const v = A.dicionario.map(d => `<div class="verbete"><span class="pal">${d.palavra}</span><span class="cls">(${d.classe})</span>
      ${d.sentidos.map((s, i) => d.sentidos.length > 1 ? ` <b>${i + 1}.</b> ${s}` : ` ${s}`).join('')}${d.sinonimo ? ` <span class="sin">Sinônimo:</span> ${d.sinonimo}.` : ''}</div>`).join('');
    return `<h2 class="pag-titulo">Está no dicionário</h2><p class="dica-arrastar">arraste a lupa para ler 🔍</p>
      <div class="dicionario" data-noswipe>
      <div class="verbetes camada-borrada"><div class="cabecalho">Dicionário do Nosso Amor · 2026</div>${v}</div><div class="verbetes camada-nitida"><div class="cabecalho">Dicionário do Nosso Amor · 2026</div>${v}</div><div class="lupa"></div></div>`;
  }, {
    enter(el) {
      const box = $('.dicionario', el);
      const mover = (x, y) => { const r = box.getBoundingClientRect(); const lx = Math.max(0, Math.min(r.width, x - r.left)), ly = Math.max(0, Math.min(r.height, y - r.top)); box.style.setProperty('--lx', lx + 'px'); box.style.setProperty('--ly', ly + 'px'); $('.camada-nitida', box).style.setProperty('--lx', (lx - 14) + 'px'); $('.camada-nitida', box).style.setProperty('--ly', (ly - 16) + 'px'); };
      if (!box._ok) {
        box._ok = true;
        box.addEventListener('pointerdown', e => { box.setPointerCapture && box.setPointerCapture(e.pointerId); mover(e.clientX, e.clientY - 40); });
        box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure) mover(e.clientX, e.clientY - 40); });
      }
      const r = box.getBoundingClientRect();
      mover(r.left + r.width * .45, r.top + 110);
    }
  });

  add('O dia do sim', '', () => {
    const pos = [[3, 6, -7], [51, 10, 6], [27, 60, -3], [4, 150, 5], [50, 160, -6], [18, 205, 3], [40, 110, -1]];
    return `<h2 class="pag-titulo">O dia do sim</h2><p class="pag-data">07 · 12 · 2026</p>
    <div class="mesa">${A.diaDoSim.fotos.map((id, i) => `<div style="position:absolute;left:${pos[i][0]}%;top:${pos[i][1]}px;width:46%;z-index:${i + 1}">${polaroid(id, { r: pos[i][2], cls: 'sem-fita' })}</div>`).join('')}
    <svg class="laco-final" viewBox="0 0 130 80"><g class="ala e"><path d="M65 40 Q20 0 8 24 Q4 52 65 40Z" fill="#b3202e"/><path d="M60 44 L30 78 L44 76 L66 46Z" fill="#9a1a28"/></g><g class="ala d"><path d="M65 40 Q110 0 122 24 Q126 52 65 40Z" fill="#c92a38"/><path d="M70 44 L100 78 L86 76 L64 46Z" fill="#9a1a28"/></g><circle class="no" cx="65" cy="40" r="10" fill="#a31c2a"/></svg></div>
    <p class="pag-texto">${A.diaDoSim.texto}</p>`;
  }, {
    async enter(el) {
      const fs = $$('.mesa .polaroid', el), laco = $('.laco-final', el); const meu = (this._run = (this._run || 0) + 1);
      fs.forEach(f => f.classList.remove('caiu')); laco.classList.remove('desfez');
      await espera(700);
      for (const f of fs) { if (meu !== this._run) return; f.classList.add('caiu'); vibrar(8); await espera(950); }
      await espera(600); laco.classList.add('desfez');
    }
  });

  add('Por que eu te amo', '', `<h2 class="pag-titulo">Por que eu te amo</h2><p class="dica-arrastar">toque no pote para tirar um bilhete</p>
    <div class="pote-area">${svgPote()}<div id="bilhete"></div><p class="contagem-bilhetes" id="contBil"></p></div>`, {
    enter(el) {
      const pote = $('.pote', el), lugar = $('#bilhete', el), cont = $('#contBil', el);
      const cores = ['#fde7a7', '#f9c6d0', '#c9e4c5', '#cfd8f6', '#f6d2b8', '#e3cdf3'];
      const atualiza = () => { cont.textContent = E.motivos.length ? `${E.motivos.length} de ${A.motivos.length} bilhetes` : ''; };
      pote.onclick = () => {
        let rest = A.motivos.map((_, i) => i).filter(i => !E.motivos.includes(i));
        let extra = '';
        if (!rest.length) { E.motivos = []; rest = A.motivos.map((_, i) => i); extra = ''; }
        const i = rest[Math.floor(Math.random() * rest.length)];
        E.motivos.push(i); salvar(); vibrar(12);
        lugar.innerHTML = `<div class="bilhete" style="--c:${cores[i % 6]};--r:${rnd(-3, 3).toFixed(1)}deg">${A.motivos[i]}</div>`;
        if (E.motivos.length === A.motivos.length) extra = 'você leu todos… mas a lista nunca acaba ♡';
        atualiza(); if (extra) cont.textContent = extra;
      };
      atualiza();
    }
  });

  add('Quebra-cabeça', '', `<h2 class="pag-titulo">Quebra-cabeça</h2><p class="dica-arrastar" id="qcDica">arraste as peças para trocar de lugar</p>
    <div class="qc-wrap"><div class="qc-moldura"><div class="qc" id="qc" data-noswipe data-nozoom></div><p class="manuscrito qc-leg" style="margin:6px 0 0;font-size:22px;display:none">a gente ♡</p></div></div>
    <p class="pag-texto" id="qcTexto" style="display:none">${A.quebraCabeca.texto}</p><button class="pular" id="qcPular" hidden>pular</button>`, {
    bloqueia: () => !E.qcFeito,
    enter(el) {
      const qc = $('#qc', el), Q = A.quebraCabeca, cols = Q.cols, rows = Q.rows, N = cols * rows, src = D.fotos[Q.foto].src;
      const fim = () => {
        qc.classList.add('resolvido'); $('.qc-wrap', el).classList.add('feito'); $('.qc-leg', el).style.display = '';
        $('#qcTexto', el).style.display = ''; $('#qcDica', el).style.display = 'none'; $('#qcPular', el).hidden = true;
        if (!E.qcFeito) { E.qcFeito = true; salvar(); vibrar([30, 40, 30]); atualizarNav(); }
      };
      if (!this._pos) {
        let p; do { p = Array.from({ length: N }, (_, i) => i).sort(() => Math.random() - .5); } while (p.some((v, i) => v === i) && p.filter((v, i) => v === i).length > 2);
        this._pos = E.qcFeito ? Array.from({ length: N }, (_, i) => i) : p; // _pos[peça] = lugar
      }
      const pos = this._pos;
      qc.innerHTML = '';
      const pecas = [];
      for (let i = 0; i < N; i++) {
        const d = document.createElement('div'); d.className = 'peca';
        const c = i % cols, r = Math.floor(i / cols);
        d.style.cssText = `width:${100 / cols}%;height:${100 / rows}%;background-image:url(${src});background-size:${cols * 100}% ${rows * 100}%;background-position:${c / (cols - 1) * 100}% ${r / (rows - 1) * 100}%`;
        qc.appendChild(d); pecas.push(d);
      }
      const coloca = () => pecas.forEach((d, i) => { const s = pos[i]; d.style.left = (s % cols) * 100 / cols + '%'; d.style.top = Math.floor(s / cols) * 100 / rows + '%'; d.classList.toggle('certa', s === i); });
      coloca();
      if (E.qcFeito) { fim(); return; }
      let arr = null;
      pecas.forEach((d, i) => {
        d.addEventListener('pointerdown', e => {
          e.preventDefault(); d.setPointerCapture && d.setPointerCapture(e.pointerId);
          const r = qc.getBoundingClientRect(), b = d.getBoundingClientRect();
          arr = { i, ox: e.clientX - b.left, oy: e.clientY - b.top, r };
          d.classList.add('arrastando');
        });
        d.addEventListener('pointermove', e => {
          if (!arr || arr.i !== i) return;
          d.style.left = (e.clientX - arr.r.left - arr.ox) + 'px'; d.style.top = (e.clientY - arr.r.top - arr.oy) + 'px';
        });
        const solta = e => {
          if (!arr || arr.i !== i) return;
          const r = arr.r, x = e.clientX - r.left, y = e.clientY - r.top;
          d.classList.remove('arrastando'); arr = null;
          const c = Math.max(0, Math.min(cols - 1, Math.floor(x / (r.width / cols)))), rw = Math.max(0, Math.min(rows - 1, Math.floor(y / (r.height / rows))));
          const lugar = rw * cols + c, outra = pos.indexOf(lugar);
          if (outra !== -1 && outra !== i) { pos[outra] = pos[i]; pos[i] = lugar; vibrar(6); }
          coloca();
          if (pos.every((s, k) => s === k)) setTimeout(fim, 350);
        };
        d.addEventListener('pointerup', solta); d.addEventListener('pointercancel', solta);
      });
      if (!E.qcInicio) { E.qcInicio = Date.now(); salvar(); }
      const falta = 120000 - (Date.now() - E.qcInicio);
      clearTimeout(this._tp);
      const mostraPular = () => { const b = $('#qcPular', el); b.hidden = false; b.onclick = () => { this._pos = Array.from({ length: N }, (_, k) => k); coloca(); fim(); }; };
      if (falta <= 0) mostraPular(); else this._tp = setTimeout(mostraPular, falta);
    }
  });

  add('Desenho de Deus', '', `<h2 class="pag-titulo">Desenho de Deus</h2>
    <div class="caderno-desenho"><div class="esboco" data-foto="${A.desenho.principal}">${imgFoto(A.desenho.principal)}
      <svg viewBox="0 0 400 300" preserveAspectRatio="none"><path class="traco" d="M120 260 Q90 180 130 110 Q170 50 220 60 Q290 70 300 150 Q305 220 260 262 M150 140 q12 -8 24 0 M230 140 q12 -8 24 0 M180 200 q30 22 60 0 M40 40 Q120 20 200 30 T370 40 M30 280 Q200 290 380 270"/></svg>
      ${svgLapis}</div></div>
    <div class="folhas">${A.desenho.folhas.map((id, i) => `<div class="folha" style="--r:${[-5, 2, 6][i]}deg"><span class="clipe"></span>${imgFoto(id)}</div>`).join('')}</div>
    <p class="pag-texto">${A.desenho.texto}</p>
    <p class="manuscrito" style="font-size:22px;color:var(--vinho);margin:14px 0 6px">tocar “${D.musicas.desenho.nome}” ♫</p>
    <div class="spotify-slot" data-musica="desenho"></div>`, {
    enter(el) { montarSpotify($('.spotify-slot', el)); const e = $('.esboco', el); const c = e.cloneNode(true); e.replaceWith(c); }
  });

  add('Os olhos mais bonitos', '', `<h2 class="pag-titulo">Os olhos mais bonitos do mundo</h2><p class="dica-arrastar">toque nos olhos dela</p>
    <div class="ovais">${A.olhos.fotos.map(id => `<button class="oval"><img src="${D.fotos[id].src}" alt="" loading="lazy"></button>`).join('')}</div>
    <div class="texto-oculto"><p class="pag-texto" id="olhosTxt" style="opacity:0;transition:opacity 2s">${A.olhos.texto}</p></div>`, {
    enter(el) { $$('.oval', el).forEach(o => o.onclick = () => { $('#olhosTxt', el).style.opacity = 1; $$('.oval img', el).forEach(i => i.style.transition = 'transform 3s ease'); $('img', o).classList.toggle('zoom'); vibrar(8); }); }
  });

  add('Nossos momentos bobos', '', `<h2 class="pag-titulo">Nossos momentos bobos</h2>
    <div class="tv"><svg class="antena" viewBox="0 0 80 40"><path d="M40 38 L12 2 M40 38 L70 4" stroke="#3a2a1d" stroke-width="3"/><circle cx="12" cy="2" r="3"/><circle cx="70" cy="4" r="3"/></svg>
      <video src="${D.video.src}" poster="${D.video.poster}" playsinline webkit-playsinline muted loop preload="metadata"></video>
      <button class="som" aria-label="Ligar o som">🔇 toque para ouvir</button><div class="botoes"><i></i><i></i></div></div>
    ${polaroid(A.bobos.foto, { cls: 'bobos-polaroid', r: 7 })}
    <p class="pag-texto">${A.bobos.texto}</p>`, {
    enter(el) {
      const v = $('video', el), b = $('.som', el);
      v.muted = true; b.textContent = '🔇 toque para ouvir';
      const p = v.play(); if (p && p.catch) p.catch(() => {});
      const alterna = () => { v.muted = !v.muted; if (v.paused) v.play().catch(() => {}); b.textContent = v.muted ? '🔇 toque para ouvir' : '🔊 som ligado'; };
      b.onclick = e => { e.stopPropagation(); alterna(); };
      v.onclick = alterna;
    },
    leave(el) { const v = $('video', el); if (v) { v.pause(); v.muted = true; } }
  });

  add('Atleticana x Cruzeirense', '', `<h2 class="pag-titulo">Atleticana x Cruzeirense</h2>
    <div class="placar"><div class="times"><span>${A.futebol.ela}</span><span>${A.futebol.eu}</span></div><div class="num" id="placarNum">? x ?</div><div class="frase-placar" id="placarFrase">toque nas camisas</div></div>
    <div class="gramado" id="gramado" role="button" aria-label="Juntar as camisas">${camisa('galo')}${camisa('raposa')}<span class="coracao-abraco">💛💙</span></div>
    <p class="pag-texto">${A.futebol.texto}</p>`, {
    enter(el) {
      const g = $('#gramado', el);
      g.onclick = () => {
        g.classList.toggle('abraco'); vibrar(15);
        if (g.classList.contains('abraco')) { $('#placarNum', el).textContent = '0 x 0'; setTimeout(() => { $('#placarFrase', el).textContent = A.futebol.placar.split('—')[1] ? A.futebol.placar.split('—')[1].trim() : A.futebol.placar; }, 600); }
      };
    }
  });

  add('Nossa família', '', `<h2 class="pag-titulo">Nossa família</h2><div class="estante">${svgEstante()}</div>
    <div class="familia-nomes">${A.familia.membros.map(m => `<div><b>${m.nome}</b><br>${m.desc}</div>`).join('')}</div>
    <p class="pag-texto">${A.familia.texto}</p>`);

  add('O nosso calendário', '', `<h2 class="pag-titulo">O nosso calendário</h2><p class="pag-data">2026</p>
    <div class="cal-mes"><button id="calAnt" aria-label="Mês anterior">‹</button><h3 id="calNome"></h3><button id="calProx" aria-label="Próximo mês">›</button></div>
    <div class="cal-grade" id="calGrade"></div><div class="cal-detalhe" id="calDet"><p class="dica-arrastar">toque num coraçãozinho ♥</p></div>`, {
    enter(el) {
      if (this._m == null) this._m = 11;
      const marc = {}; A.calendario.forEach(c => { marc[c.dia] = c; });
      const meses = [5, 6, 7, 8, 9, 10, 11];
      const desenha = () => {
        const m = this._m, ini = new Date(2026, m, 1), nd = new Date(2026, m + 1, 0).getDate();
        $('#calNome', el).textContent = ini.toLocaleDateString('pt-BR', { month: 'long' });
        let h = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(s => `<div class="sem">${s}</div>`).join('');
        for (let i = 0; i < ini.getDay(); i++) h += '<div></div>';
        for (let d = 1; d <= nd; d++) {
          const k = `2026-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          h += `<div class="dia ${marc[k] ? 'marcado' : ''}" ${marc[k] ? `data-k="${k}" role="button"` : ''}>${d}</div>`;
        }
        $('#calGrade', el).innerHTML = h;
        $('#calAnt', el).style.visibility = meses.indexOf(m) > 0 ? 'visible' : 'hidden';
        $('#calProx', el).style.visibility = meses.indexOf(m) < meses.length - 1 ? 'visible' : 'hidden';
        $$('[data-k]', el).forEach(c => c.onclick = () => {
          $$('[data-k]', el).forEach(x => x.classList.remove('sel')); c.classList.add('sel');
          const it = marc[c.dataset.k];
          $('#calDet', el).innerHTML = `<h4>${it.titulo}</h4><p>${it.texto}</p>${it.foto ? polaroid(it.foto, { r: -2 }) : ''}`;
          vibrar(8);
        });
      };
      $('#calAnt', el).onclick = () => { const i = meses.indexOf(this._m); if (i > 0) { this._m = meses[i - 1]; desenha(); } };
      $('#calProx', el).onclick = () => { const i = meses.indexOf(this._m); if (i < meses.length - 1) { this._m = meses[i + 1]; desenha(); } };
      desenha();
    }
  });

  add('Quanto você me conhece?', '', `<h2 class="pag-titulo">Quanto você me conhece?</h2><div class="quiz" id="quiz"></div>`, {
    enter(el) {
      if (this._q) return;
      this._q = { i: 0, ok: 0 };
      const box = $('#quiz', el), Q = A.quiz;
      const estrelas = () => `<div class="estrelas">${Q.map((_, k) => `<span class="${k < this._q.ok ? 'on' : ''}">★</span>`).join('')}</div>`;
      const mostra = () => {
        const s = this._q;
        if (s.i >= Q.length) {
          box.innerHTML = `${estrelas()}<p class="pergunta">Você acertou ${s.ok} de ${Q.length}!</p><p class="pag-texto">${s.ok === Q.length ? 'Claro. Você me conhece de cor. ♡' : 'Não importa a nota: você é a minha pessoa. ♡'}</p><button class="btn claro" id="quizDeNovo">jogar de novo</button>`;
          $('#quizDeNovo', box).onclick = () => { this._q = { i: 0, ok: 0 }; mostra(); };
          return;
        }
        const q = Q[s.i];
        box.innerHTML = `${estrelas()}<p class="dica-arrastar">pergunta ${s.i + 1} de ${Q.length}</p><p class="pergunta">${q.p}</p><div class="opcoes">${q.ops.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><p class="feedback"></p>`;
        $$('.opcoes button', box).forEach(b => b.onclick = () => {
          if (box._trava) return; box._trava = true;
          const k = +b.dataset.k, ok = k === q.certa;
          b.classList.add(ok ? 'certa' : 'errada'); if (!ok) $(`[data-k="${q.certa}"]`, box).classList.add('certa');
          if (ok) { s.ok++; $$('.estrelas span', box)[s.ok - 1].classList.add('on'); }
          $('.feedback', box).textContent = ok ? A.quizAcerto : A.quizErro; vibrar(ok ? 20 : [10, 40, 10]);
          setTimeout(() => { box._trava = false; s.i++; mostra(); }, 1900);
        });
      };
      mostra();
    }
  });

  add('Raspadinha surpresa', '', `<h2 class="pag-titulo">Raspadinha surpresa</h2><p class="dica-arrastar">raspe com o dedo ✨</p>
    <div class="raspa" data-noswipe><div class="premio"><b>${A.raspadinha.titulo}</b><span>${A.raspadinha.texto}</span></div><canvas></canvas></div>
    <p class="pag-texto" id="raspaTxt" style="opacity:0;transition:opacity 1.5s">${D.valeRodape}</p>`, {
    enter(el) {
      const cv = $('.raspa canvas', el);
      if (E.raspou) { cv.style.display = 'none'; $('#raspaTxt', el).style.opacity = 1; return; }
      if (cv._ok) return; cv._ok = true;
      const dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth || 290, h = cv.clientHeight || 190;
      cv.width = w * dpr; cv.height = h * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr);
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#f3dc95'); g.addColorStop(.45, '#b88d35'); g.addColorStop(.7, '#f1d68e'); g.addColorStop(1, '#a87d2b');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${Math.random() * .25})`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      c.fillStyle = '#5a3a10'; c.font = '600 30px Caveat, cursive'; c.textAlign = 'center'; c.fillText('raspe aqui ✨', w / 2, h / 2 + 10);
      c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 38;
      let ult = null, n = 0;
      const risca = (x, y) => { c.beginPath(); if (ult) { c.moveTo(ult[0], ult[1]); c.lineTo(x, y); c.stroke(); } else { c.arc(x, y, 19, 0, 6.283); c.fill(); } ult = [x, y]; if (++n % 12 === 0) confere(); };
      const confere = () => {
        const d = c.getImageData(0, 0, cv.width, cv.height).data; let t = 0, z = 0;
        for (let i = 3; i < d.length; i += 4 * 16) { t++; if (d[i] === 0) z++; }
        if (z / t > .55) { cv.style.opacity = 0; setTimeout(() => cv.style.display = 'none', 1000); E.raspou = true; salvar(); vibrar([20, 30, 20]); $('#raspaTxt', el).style.opacity = 1; }
      };
      const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); ult = null; risca(...xy(e)); });
      cv.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') { if (ult || e.pointerType !== 'mouse') risca(...xy(e)); } });
      cv.addEventListener('pointerup', () => { ult = null; confere(); });
    }
  });

  add('A nossa música', 'noite', () => {
    let est = ''; for (let i = 0; i < 26; i++) est += `<i class="est" style="left:${rnd(4, 96).toFixed(0)}%;top:${rnd(4, 90).toFixed(0)}%;animation-delay:${rnd(0, 2).toFixed(1)}s"></i>`;
    return `<h2 class="pag-titulo">A nossa música</h2><div class="janela-noite"><div class="lua"></div>${est}<div class="luzinhas" style="top:0"></div></div>
      <p class="musica-nome">${D.musicas.principal.nome}</p><p class="musica-artista">${D.musicas.principal.artista}</p>
      <div class="spotify-slot" data-musica="principal"></div>`;
  }, { enter(el) { montarSpotify($('.spotify-slot', el)); const l = $('.janela-noite .luzinhas', el); if (!l.children.length) luzinhas(l, 9); } });

  add('Apague a luz…', 'escuro', `<div class="lanterna" data-noswipe>
      <div class="revelado">${svgCoracaoEstrelas()}<p class="frase-luz">${A.lanterna}</p></div>
      <div class="facho"></div><p class="titulo-escuro">Apague a luz…</p><p class="instr">arraste o dedo para iluminar</p></div>`, {
    enter(el) {
      const box = $('.lanterna', el), rev = $('.revelado', el), facho = $('.facho', el);
      let andou = 0, ult = null;
      const set = (x, y) => { const r = box.getBoundingClientRect(); const lx = x - r.left, ly = y - r.top; [rev, facho].forEach(n => { n.style.setProperty('--lx', lx + 'px'); n.style.setProperty('--ly', ly + 'px'); });
        if (ult) andou += Math.hypot(lx - ult[0], ly - ult[1]); ult = [lx, ly];
        if (andou > 2600 && !rev.classList.contains('tudo')) { rev.classList.add('tudo'); $('.instr', el).textContent = '✨'; vibrar(30); } };
      if (!box._ok) {
        box._ok = true;
        box.addEventListener('pointerdown', e => { box.setPointerCapture && box.setPointerCapture(e.pointerId); ult = null; set(e.clientX, e.clientY - 50); });
        box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure) set(e.clientX, e.clientY - 50); });
      }
      rev.classList.remove('tudo'); andou = 0; const r = box.getBoundingClientRect(); ult = null; set(r.left + r.width / 2, r.top + r.height * .88); ult = null;
    }
  });

  add('Coisas que eu ainda quero viver com você', '', `<h2 class="pag-titulo">Coisas que eu ainda quero viver com você</h2>
    <div class="lista-caderno">${A.promessas.map((p, i) => `<button class="promessa" data-i="${i}"><span class="caixinha"></span><span>${p}<small>promessa guardada</small></span></button>`).join('')}</div>`, {
    enter(el) {
      const sync = () => $$('.promessa', el).forEach(b => { const f = E.promessas.includes(+b.dataset.i); b.classList.toggle('feita', f); $('.caixinha', b).textContent = f ? '♥' : ''; });
      $$('.promessa', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!E.promessas.includes(i)) { E.promessas.push(i); salvar(); vibrar(12); } sync(); });
      sync();
    }
  });

  add('Última página do livro', 'branca ultima', () => {
    let f = ''; for (let i = 0; i < 30; i++) f += `<i style="left:${rnd(0, 100).toFixed(0)}%;width:${rnd(3, 7).toFixed(0)}px;height:auto;aspect-ratio:1;animation-duration:${rnd(8, 16).toFixed(1)}s;animation-delay:-${rnd(0, 16).toFixed(1)}s;--dx:${rnd(-30, 30).toFixed(0)}px"></i>`;
    return `<div class="neve-pag">${f}</div><p class="letra-a-letra" id="letraTxt"></p><p class="continua" id="continua">continua…</p>`;
  }, {
    async enter(el) {
      const t = $('#letraTxt', el), txt = A.ultimaPagina; const meu = (this._run = (this._run || 0) + 1);
      if (this._feito || reduz) { this._feito = true; t.textContent = txt; $('#continua', el).classList.add('ver'); return; }
      t.textContent = ''; $('#continua', el).classList.remove('ver');
      await espera(1200);
      for (const ch of txt) { if (meu !== this._run) return; t.textContent += ch; await espera(ch === ' ' ? 60 : ch === '.' ? 500 : 110); }
      this._feito = true; await espera(900); $('#continua', el).classList.add('ver');
    }
  });

  add('Carta para o Natal de 2027', '', `<h2 class="pag-titulo">Carta para o futuro</h2><p class="pag-data">Natal de 2027</p>
    <div class="envelope" id="envelope" role="button" aria-label="Abrir o envelope"><div class="corpo"></div><div class="aba"></div><div class="lacre">L</div><p class="sobrescrito">${A.carta2027.envelope}</p></div>
    <div class="contagem-2027" id="cont2027"></div><div id="carta2027"></div>`, {
    enter(el) {
      const env = $('#envelope', el), alvo = Date.parse(D.datas.natal2027);
      env.onclick = () => {
        const falta = alvo - Date.now();
        if (falta > 0) {
          env.classList.remove('balanca'); void env.offsetWidth; env.classList.add('balanca'); vibrar(15);
          const dias = Math.ceil(falta / 86400000);
          $('#cont2027', el).innerHTML = `ainda não, princesa 😏<br>faltam ${dias} dias para o Natal de 2027`;
        } else {
          env.classList.add('aberto');
          $('#carta2027', el).innerHTML = `<div class="carta-2027">${A.carta2027.texto}</div>`;
        }
      };
    }
  });
  return P;
}

/* ================= ÁLBUM: NAVEGAÇÃO ================= */
let atual = 0, virando = false, albumMontado = false;
function montarAlbum() {
  if (albumMontado) return; albumMontado = true;
  PAGINAS = definirPaginas();
  const box = $('#paginas');
  box.innerHTML = PAGINAS.map((p, i) => `<article class="pagina ${p.cls}" data-i="${i}"><div class="conteudo">${typeof p.html === 'function' ? '' : p.html}</div></article>`).join('');
  PAGINAS.forEach((p, i) => { if (typeof p.html === 'function') $(`.pagina[data-i="${i}"] .conteudo`).innerHTML = p.html(); });
  $('#btnAnt').onclick = () => irPara(atual - 1, -1);
  $('#btnProx').onclick = () => { if (atual === PAGINAS.length - 1) return fecharLivro(); irPara(atual + 1, 1); };
  let x0 = null, y0 = 0;
  box.addEventListener('touchstart', e => { if (e.target.closest('[data-noswipe]')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) $('#btnProx').click(); else if (atual > 0) irPara(atual - 1, -1); }
  });
  document.addEventListener('keydown', e => { if (!$('#album').classList.contains('ativa')) return; if (e.key === 'ArrowRight') $('#btnProx').click(); if (e.key === 'ArrowLeft' && atual > 0) irPara(atual - 1, -1); });
}
function atualizarNav() {
  const p = PAGINAS[atual];
  $('#contadorPag').textContent = `${atual + 1} de ${PAGINAS.length}`;
  $('#btnAnt').disabled = atual === 0;
  const prox = $('#btnProx'), ultima = atual === PAGINAS.length - 1;
  prox.classList.toggle('fechar-livro', ultima);
  prox.textContent = ultima ? 'fechar o livro ›' : '›';
  prox.disabled = !!(p.bloqueia && p.bloqueia());
}
function irPara(i, dir, inicial) {
  if (i < 0 || i >= PAGINAS.length || virando) return;
  const cur = PAGINAS[atual];
  if (!inicial && dir > 0 && cur.bloqueia && cur.bloqueia()) return;
  if (!inicial && dir > 0 && i > E.maxPagina + 1) return; // sem pular para o fim
  const velho = $(`.pagina[data-i="${atual}"]`), novo = $(`.pagina[data-i="${i}"]`);
  if (!inicial && velho !== novo) {
    cur.leave && cur.leave(velho);
    virando = true;
    if (dir > 0 && !reduz) { velho.classList.add('vira-sai'); velho.classList.remove('ativa'); novo.classList.add('ativa'); }
    else if (!reduz) { novo.classList.add('vira-volta', 'ativa'); velho.classList.remove('ativa'); }
    else { velho.classList.remove('ativa'); novo.classList.add('ativa'); }
    setTimeout(() => { velho.classList.remove('vira-sai'); novo.classList.remove('vira-volta'); virando = false; }, reduz ? 20 : 1000);
  } else { $$('.pagina.ativa').forEach(p => p.classList.remove('ativa')); novo.classList.add('ativa'); }
  atual = i; E.pagina = i; E.maxPagina = Math.max(E.maxPagina, i); salvar();
  $('.conteudo', novo).scrollTop = 0;
  const pg = PAGINAS[i];
  if (pg.enter) { try { pg.enter(novo); } catch (e) { console.error(e); } }
  atualizarNav(); progresso();
  // pré-carrega as imagens da próxima página
  const prox = $(`.pagina[data-i="${i + 1}"]`); if (prox) $$('img[loading="lazy"]', prox).forEach(im => { const x = new Image(); x.src = im.src; });
}
function fecharLivro() {
  if (virando) return; virando = true;
  const livro = $('#livro');
  livro.style.transition = 'transform 2.2s ease, opacity 2.2s ease';
  livro.style.transform = 'perspective(1400px) rotateY(-70deg) scale(.6)';
  livro.style.opacity = '0';
  PAGINAS[atual].leave && PAGINAS[atual].leave($(`.pagina[data-i="${atual}"]`));
  setTimeout(() => { virando = false; abrirCaderninho(); }, reduz ? 100 : 2300);
}

/* ================= CADERNINHO ================= */
function abrirCaderninho() {
  mostrar('caderninho');
  const capa = $('#cadCapa');
  capa.classList.add('chegando');
  const abre = () => {
    capa.classList.add('abrindo'); vibrar(20);
    setTimeout(() => { capa.hidden = true; $('#cadFolha').hidden = false; escreverCaderno(); }, reduz ? 50 : 1300);
  };
  capa.onclick = abre; capa.onkeydown = e => { if (e.key === 'Enter') abre(); };
}
async function escreverCaderno() {
  const box = $('#cadTexto'), folha = $('#cadFolha');
  box.innerHTML = '';
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
  const linhas = [];
  for (const par of D.caderninho) {
    if (!par) { linhas.push(''); continue; }
    const p = document.createElement('p');
    p.innerHTML = par.split(' ').map(w => `<span>${w}</span>`).join(' ');
    box.appendChild(p);
    let atualL = [], topo = null;
    p.querySelectorAll('span').forEach(s => {
      if (atualL.length && s.offsetTop > topo + 5) { linhas.push(atualL.join(' ')); atualL = []; }
      if (!atualL.length) topo = s.offsetTop;
      atualL.push(s.textContent);
    });
    if (atualL.length) linhas.push(atualL.join(' '));
    p.remove();
  }
  box.innerHTML = linhas.map(l => `<span class="linha" style="white-space:nowrap">${l || '&nbsp;'}</span>`).join('');
  const els = $$('.linha', box);
  for (const el of els) {
    const t = E.cadernoLido || reduz ? 0 : Math.max(.35, el.textContent.trim().length * .05);
    el.style.setProperty('--t', t + 's');
    el.classList.add('escrita');
    const alvo = el.offsetTop - folha.clientHeight * .55;
    if (alvo > folha.scrollTop) folha.scrollTo({ top: alvo, behavior: reduz ? 'auto' : 'smooth' });
    await espera(t * 1000 + (el.textContent.trim() ? 260 : 500));
  }
  $('#cadAssinatura').textContent = D.assinatura;
  $('#cadAssinatura').classList.add('ver');
  await espera(1400);
  const b = $('#btnFinal'); b.textContent = D.botaoFinal; b.hidden = false;
  folha.scrollTo({ top: folha.scrollHeight, behavior: 'smooth' });
  E.cadernoLido = true; salvar(); progresso();
  b.onclick = festa;
}
function festa() {
  vibrar([40, 60, 40, 60, 80]);
  neve.set(320);
  const simb = ['❤️', '💜', '♥', '✨', '❄️', '💛', '🤍'];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('span'); s.className = 'coracao-voa'; s.textContent = simb[i % simb.length];
    const ang = rnd(0, Math.PI * 2), dist = rnd(140, 460);
    s.style.cssText = `left:50%;top:60%;--s:${rnd(16, 38).toFixed(0)}px;--d:${rnd(2.2, 4.4).toFixed(1)}s;--dx:${(Math.cos(ang) * dist).toFixed(0)}px;--dy:${(Math.sin(ang) * dist - 160).toFixed(0)}px;--rot:${rnd(-90, 90).toFixed(0)}deg;animation-delay:${rnd(0, .8).toFixed(2)}s`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 5600);
  }
  setTimeout(() => { $('#finalTexto').textContent = D.mensagemFinal; $('#final').hidden = false; }, reduz ? 100 : 2600);
}

/* ================= RELÓGIO GERAL ================= */
setInterval(() => {
  if (tickModal && !$('#modal').hidden) tickModal();
  if ($('#album').classList.contains('ativa') && PAGINAS[atual] && PAGINAS[atual].tick) PAGINAS[atual].tick($(`.pagina[data-i="${atual}"]`));
}, 1000);

/* ================= INÍCIO ================= */
abertura();
if (E.etapa === 'casa') { montarCasa(); mostrar('casa'); }
else if (E.etapa === 'album') { montarCasa(); montarAlbum(); mostrar('album'); irPara(Math.min(E.pagina, PAGINAS.length - 1), 0, true); }
else if (E.etapa === 'caderninho') { montarAlbum(); abrirCaderninho(); }
else mostrar('abertura');
// atalho para recomeçar do zero: adicione ?recomecar ao link
if (/[?&]recomecar/.test(location.search)) { try { localStorage.removeItem(CHAVE); } catch (e) {} location.replace(location.pathname); }
})();
