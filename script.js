/* =========================================================
   Gazebo — cerâmicas feitas à mão
   Produtos, sacola e animações guiadas pela rolagem.
   ========================================================= */

/* ---------- CONFIGURE AQUI ---------- */
// Número do WhatsApp com DDI e DDD, só números. Ex.: '5511999998888'
const WHATSAPP = '554796090880';
const INSTAGRAM = 'https://www.instagram.com/tarycialuchtenberg/';
// Pedido a partir deste valor aparece como "frete grátis". Use 0 para esconder a barra.
const FREE_SHIPPING = 300;

// Preços: ponto médio das faixas sugeridas no catálogo. Ajuste à vontade.
// "line" define o filtro da loja; "home: true" coloca a peça na faixa horizontal.
const PRODUCTS = [
  { id: 'home-ramo',        name: 'Home · Ramo',          line: 'home',       type: 'Cachepô',  price: 110, img: 'public/produtos/cachepo-ramo.jpg',        home: true, desc: 'Esmalte branco rústico, plaqueta “HOME” com ramo em baixo-relevo e interior turquesa.' },
  { id: 'home-coracao',     name: 'Home · Coração',       line: 'home',       type: 'Cachepô',  price: 95,  img: 'public/produtos/cachepo-coracao.jpg',     home: true, desc: 'Coração texturizado com renda floral e “HOME” carimbado, sobre esmalte branco e argila aparente.' },
  { id: 'home-casinha',     name: 'Home · Casinha',       line: 'home',       type: 'Cachepô',  price: 90,  img: 'public/produtos/cachepo-casinha.jpg',     home: true, desc: 'Aplique em formato de casinha com folha e “HOME” carimbado; base e borda em argila natural.' },
  { id: 'essencial',        name: 'Essencial',            line: 'home',       type: 'Cachepô',  price: 75,  img: 'public/produtos/cachepo-essencial.jpg',        home: true, desc: 'Liso, branco texturizado por fora e turquesa manchado por dentro. Combina com toda a linha Home.' },
  { id: 'meu-cafe',         name: 'Meu Café · Teu Café',  line: 'cafe',       type: 'Par de copinhos', price: 110, img: 'public/produtos/meu-teu-cafe.jpg', home: true, desc: 'Par de copinhos com textura de casca de árvore, plaqueta carimbada e interior verde-água.' },
  { id: 'coffee',           name: 'Copinho Coffee',       line: 'cafe',       type: 'Copinho',  price: 55,  img: 'public/produtos/copinho-coffee.jpg',           home: true, desc: 'Coração em argila com “COFFEE” carimbado e interior vinho.' },
  { id: 'xicara-love',      name: 'Xícara Love',          line: 'cafe',       type: 'Xícara',   price: 95,  img: 'public/produtos/xicara-love.jpg',      home: true, desc: 'Argila salpicada, alça com coração rosa, coração no fundo e “LOVE” carimbado.' },
  { id: 'porta-esponja-rosa', name: 'Porta-Esponja Rosa', line: 'cozinha',    type: 'Porta-esponja', price: 170, img: 'public/images/ceramicas/09-porta-esponja-rosa.jpg', desc: 'Para a esponja da pia: abertura na frente, rosa modelada à mão no topo, folhas esverdeadas e textura de escamas.' },
  { id: 'descanso',         name: 'Descanso Florido',     line: 'cozinha',    type: 'Descanso', price: 50,  img: 'public/produtos/descanso-florido.jpg',         desc: 'Oval com pegadores laterais e flores em baixo-relevo. Descanso de colher ou porta-joias.' },
  { id: 'prato-passarinho', name: 'Prato Coração com Passarinho', line: 'mesa', type: 'Prato',  price: 105, img: 'public/produtos/prato-coracao-passarinho.jpg', desc: 'Ramos gravados à mão e passarinho modelado na borda, sobre argila escura.' },
  { id: 'queijo',           name: 'Petisqueira Queijo',   line: 'mesa',       type: 'Petisqueira', price: 130, img: 'public/produtos/petisqueira-queijo.jpg',        desc: 'Em formato de fatia de queijo: dois compartimentos triangulares, interior amarelo e bolinhas em relevo.' },
  { id: 'bowl',             name: 'Bowl Orgânico',        line: 'mesa',       type: 'Bowl · avulso', price: 65, img: 'public/images/ceramicas/08-tigelas-empilhadas.jpg',          desc: 'Formato irregular, argila salpicada e textura de renda.' },
  { id: 'bowls-trio',       name: 'Trio de Bowls Orgânicos', line: 'mesa',    type: 'Bowl · trio', price: 170, img: 'public/images/ceramicas/08-tigelas-empilhadas.jpg',            desc: 'Três bowls irregulares de argila salpicada com textura de renda.' },
  { id: 'prato-ondulado',   name: 'Prato Ondulado',       line: 'home',       type: 'Prato com suporte', price: 95, img: 'public/images/ceramicas/01-prato-ondulado.jpg', desc: 'Borda ondulada, esmalte verde com respingos azul-claro e um suporte no centro.' },
  { id: 'tigela-renda',     name: 'Tigela Renda',         line: 'mesa',       type: 'Tigela',   price: 85,  img: 'public/images/ceramicas/02-tigela-renda.jpg',  desc: 'Formato orgânico, argila salpicada e renda prensada por dentro e por fora.' },
  { id: 'tigela-margaridas', name: 'Tigela Margaridas',   line: 'mesa',       type: 'Tigela',   price: 75,  img: 'public/images/ceramicas/03-tigela-margaridas.jpg', desc: 'Branca salpicada por fora, terracota por dentro, com margaridas pintadas à mão no fundo.' },
  { id: 'tigela-listrada',  name: 'Tigela Listrada Coração', line: 'mesa',    type: 'Tigela',   price: 75,  img: 'public/images/ceramicas/04-tigela-listrada-coracao.jpg', desc: 'Listras azuis pintadas à mão por fora e um coração vermelho no fundo.' },
  { id: 'pratinho-nome',    name: 'Pratinho com Nome',    line: 'mesa',       type: 'Pratinho personalizado', price: 60, img: 'public/images/ceramicas/05-pratinho-victoria.jpg', desc: 'Bolinhas azuis em relevo e um nome carimbado no centro. Na foto, “Victória”: você escolhe o seu.' },
  { id: 'travessa-oval',    name: 'Travessa Oval',        line: 'mesa',       type: 'Travessa', price: 95,  img: 'public/images/ceramicas/06-travessa-oval.jpg',  desc: 'Alongada e rasa, argila clara salpicada com faixas de esmalte branco.' },
  { id: 'bandeja-lavanda',  name: 'Bandeja Lavanda',      line: 'home',       type: 'Bandeja',  price: 85,  img: 'public/images/ceramicas/07-bandeja-lavanda.jpg', desc: 'Retangular, com bordas dobradas e ramos de lavanda gravados e pintados à mão.' },
  { id: 'tag-home',         name: 'Tag Home',             line: 'acessorios', type: 'Tag · unidade', price: 22, img: 'public/produtos/tags-home.jpg',      desc: 'Casinha com conta de madeira e cordão, para chaves, puxadores ou presentes.' },
  { id: 'tags-kit',         name: 'Kit 4 Tags Home',      line: 'acessorios', type: 'Tag · kit com 4', price: 70, img: 'public/produtos/tags-home.jpg',    desc: 'Quatro casinhas com conta de madeira e cordão. Bom de presente.' },
];
const MAX_QTY = 10;

// ESTOQUE: true = loja inteira sem estoque (ninguém consegue adicionar à sacola).
// Para liberar, mude para false. Para esgotar só uma peça, coloque soldOut: true nela.
const SEM_ESTOQUE = true;
const available = p => !SEM_ESTOQUE && !p.soldOut;

/* ---------- Utilidades ---------- */
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - t, 3);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = id => PRODUCTS.find(p => p.id === id);
const imgPath = p => p.img.includes('/') ? p.img : `img/produtos/${p.img}.jpg`;
const waUrl = text => WHATSAPP ? `https://wa.me/${WHATSAPP}${text ? '?text=' + encodeURIComponent(text) : ''}` : null;

/* ---------- Cards ---------- */
function cardHTML(p) {
  return `
    <article class="card${available(p) ? '' : ' soldout'}" data-cat="${p.line}">
      <figure class="media" data-label="${imgPath(p)}"><img src="${imgPath(p)}" alt="${p.name}" loading="lazy">${available(p) ? '' : '<span class="badge">Sem estoque</span>'}</figure>
      <p class="type">${p.type}</p>
      <div class="card-row"><h3>${p.name}</h3><span class="price">${brl(p.price)}</span></div>
      <p class="meta">${p.desc}</p>
      ${available(p)
        ? `<button class="add" data-id="${p.id}">Adicionar à sacola</button>`
        : `<button class="add" data-id="${p.id}" disabled>Sem estoque</button>`}
    </article>`;
}
const studioFirst = [...PRODUCTS].sort((x, y) => y.img.startsWith('public/') - x.img.startsWith('public/'));
$('#hTrack').innerHTML = studioFirst.filter(p => p.home).map(cardHTML).join('');
$('#grid').innerHTML = studioFirst.map(cardHTML).join('');
$$('[data-price]').forEach(el => (el.textContent = brl(byId(el.dataset.price).price)));
$$('.add-inline').forEach(b => {
  const p = byId(b.dataset.id);
  if (!available(p)) { b.disabled = true; b.textContent = `${p.name} · Sem estoque`; }
});

/* ---------- Links de contato ---------- */
const waGeneral = waUrl('Olá! Vi o site e queria saber sobre uma encomenda.');
[$('#waLink'), ...$$('.wa')].forEach(a => {
  if (waGeneral) a.href = waGeneral;
  else a.addEventListener('click', e => { e.preventDefault(); toast('Configure o número do WhatsApp em script.js.'); });
});
if (INSTAGRAM) { $('#igLink').href = INSTAGRAM; $('#igLink').target = '_blank'; }

/* ---------- Imagens: aviso some quando a foto carrega ---------- */
function watchImages(root = document) {
  $$('.media img', root).forEach(img => {
    const fig = img.closest('.media');
    const ok = () => fig.classList.add('loaded');
    const bad = () => fig.classList.add('missing');
    if (img.complete) (img.naturalWidth ? ok() : bad());
    else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', bad, { once: true }); }
  });
}
watchImages();

/* ---------- Filtros da loja ---------- */
const gridObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); gridObserver.unobserve(e.target); } });
}, { rootMargin: '0px 0px -10% 0px' });

function observeGrid() {
  $$('#grid .card:not(.gone)').forEach((c, i) => {
    c.style.transitionDelay = `${(i % 4) * 80}ms`;
    gridObserver.observe(c);
  });
}
observeGrid();

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#filters button').forEach(x => x.classList.toggle('active', x === b));
  const f = b.dataset.f;
  $$('#grid .card').forEach(c => {
    c.classList.toggle('gone', f !== 'todos' && c.dataset.cat !== f);
    c.classList.remove('in');
  });
  requestAnimationFrame(observeGrid);
});

/* ---------- Sacola ---------- */
let bag = JSON.parse(localStorage.getItem('gazebo-bag-v2') || '{}');
for (const id in bag) if (!byId(id) || !available(byId(id))) delete bag[id];
const drawer = $('#drawer'), overlay = $('#overlay');

const bagItems = () => Object.entries(bag).map(([id, q]) => ({ ...byId(id), q }));
function saveBag() { localStorage.setItem('gazebo-bag-v2', JSON.stringify(bag)); renderBag(); }
function openBag(v = true) { drawer.classList.toggle('open', v); overlay.classList.toggle('open', v); }

function renderBag() {
  const items = bagItems();
  const count = items.reduce((s, i) => s + i.q, 0);
  const total = items.reduce((s, i) => s + i.q * i.price, 0);
  $('#bagCount').textContent = count;
  $('#bagTotal').textContent = brl(total);
  $('#ship').hidden = !FREE_SHIPPING;
  if (FREE_SHIPPING) {
    const left = FREE_SHIPPING - total;
    $('#shipText').innerHTML = left > 0
      ? `Faltam <strong>${brl(left)}</strong> para o frete grátis.`
      : `<strong>Frete grátis</strong> liberado.`;
    $('#shipBar').style.width = `${clamp(total / FREE_SHIPPING) * 100}%`;
  }
  $('#checkout').disabled = !count;
  $('#bagList').innerHTML = items.length ? items.map(i => `
    <li class="bag-item">
      <figure class="media" data-label=""><img src="${imgPath(i)}" alt=""></figure>
      <div>
        <h4>${i.name}</h4>
        <div class="qty"><button data-dec="${i.id}" aria-label="Diminuir">−</button><span>${i.q}</span><button data-inc="${i.id}" aria-label="Aumentar">+</button></div>
        <button class="rm" data-rm="${i.id}">Remover</button>
      </div>
      <span class="lp">${brl(i.price * i.q)}</span>
    </li>`).join('') : `<li class="bag-empty">Sua sacola ainda está vazia.</li>`;
  watchImages($('#bagList'));
}

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
}

function addToBag(id, btn) {
  const p = byId(id);
  if (!available(p)) return toast(`${p.name} está sem estoque no momento.`);
  if ((bag[id] || 0) >= MAX_QTY) return toast(`Para mais de ${MAX_QTY} unidades, fale com a gente pelo WhatsApp.`);
  bag[id] = (bag[id] || 0) + 1; saveBag();
  const c = $('#bagCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  setTimeout(() => c.classList.remove('bump'), 450);
  if (btn && btn.classList.contains('add')) {
    btn.textContent = 'Adicionado ✓';
    setTimeout(() => (btn.textContent = 'Adicionar à sacola'), 1400);
  }
  toast(`${p.name} foi para a sacola.`);
}

document.addEventListener('click', e => {
  const add = e.target.closest('.add, .add-inline');
  if (add) return addToBag(add.dataset.id, add);
  const { inc, dec, rm } = e.target.dataset;
  if (inc) { if (available(byId(inc)) && bag[inc] < MAX_QTY) bag[inc]++; saveBag(); }
  if (dec) { bag[dec]--; if (bag[dec] <= 0) delete bag[dec]; saveBag(); }
  if (rm) { delete bag[rm]; saveBag(); }
});
$('#bagBtn').addEventListener('click', () => openBag(true));
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
function toggleMenu(v = !mobileMenu.classList.contains('open')) {
  mobileMenu.classList.toggle('open', v); menuBtn.classList.toggle('open', v);
  menuBtn.setAttribute('aria-expanded', v); nav.classList.toggle('menu-open', v);
}
menuBtn.addEventListener('click', () => toggleMenu());
$$('a', mobileMenu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
$('#closeBag').addEventListener('click', () => openBag(false));
overlay.addEventListener('click', () => openBag(false));
document.addEventListener('keydown', e => e.key === 'Escape' && openBag(false));

$('#checkout').addEventListener('click', () => {
  const items = bagItems(); if (!items.length) return;
  const total = items.reduce((s, i) => s + i.q * i.price, 0);
  const text = ['Olá! Quero fazer este pedido:', '',
    ...items.map(i => `• ${i.q}× ${i.name} — ${brl(i.price * i.q)}`),
    '', `Subtotal: ${brl(total)}`, '', 'Pode me passar o frete e a forma de pagamento?'].join('\n');
  const url = waUrl(text);
  if (url) window.open(url, '_blank', 'noopener');
  else toast('Configure o número do WhatsApp em script.js para receber pedidos.');
});
renderBag();

$('#news').addEventListener('submit', e => {
  e.preventDefault(); e.target.hidden = true; $('#newsOk').hidden = false;
});

/* ---------- Manifesto: palavra por palavra ---------- */
const manifesto = $('#manifesto');
const highlight = ['mão,', 'renda,', 'carimbo,', 'verdade.'];
manifesto.innerHTML = manifesto.textContent.trim().split(/\s+/)
  .map(w => `<span class="w${highlight.includes(w.toLowerCase()) ? ' hl' : ''}">${w}</span>`).join(' ');
const words = $$('.w', manifesto);

/* ---------- Destaques ---------- */
const steps = $$('.step'), frames = $$('.fm');
const stepObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const i = +e.target.dataset.step;
    steps.forEach(s => s.classList.toggle('active', s === e.target));
    frames.forEach(f => f.classList.toggle('active', +f.dataset.step === i));
    $('#fmNum').textContent = String(i + 1).padStart(2, '0');
  });
}, { rootMargin: '-45% 0px -45% 0px' });
steps.forEach(s => stepObserver.observe(s));

/* ---------- Números ---------- */
const numObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = reduced ? 0 : 1600;
    const tick = now => {
      const t = dur ? clamp((now - t0) / dur) : 1;
      el.textContent = Math.round(end * ease(t)).toLocaleString('pt-BR');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    numObserver.unobserve(el);
  });
}, { threshold: .6 });
$$('[data-count]').forEach(n => numObserver.observe(n));

/* ---------- Processo ---------- */
const liObserver = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('in'));
}, { rootMargin: '0px 0px -15% 0px' });
$$('.process-list li').forEach(li => liObserver.observe(li));

/* ---------- Motor de rolagem ---------- */
const hero = $('#hero'), heroMedia = $('#heroMedia'), caption = $('#heroCaption');
const lineL = $('.ht-left'), lineR = $('.ht-right'), kicker = $('.hero-kicker'), hint = $('.scroll-hint');
const hsec = $('#colecao'), track = $('#hTrack'), hProg = $('#hProgress');
const m1 = $('#marquee1'), m2 = $('#marquee2');
const pList = $('#processList'), pFill = $('#processFill');
const cta = $('.cta'), ctaMedia = $('.cta-media');
const nav = $('#nav');

let vw, vh, lastY = 0;
function measure() {
  vw = innerWidth; vh = innerHeight;
  const dist = Math.max(0, track.scrollWidth - vw);
  hsec.style.height = `${dist + vh}px`;
  hsec.dataset.dist = dist;
}

const progressOf = el => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - vh));
};

function frame() {
  const y = scrollY;
  const mobile = vw < 720;

  // nav
  nav.classList.toggle('solid', y > 40);
  nav.classList.toggle('hide', y > lastY && y > vh * 2.6 && !drawer.classList.contains('open') && !mobileMenu.classList.contains('open'));
  lastY = y;

  // hero: a foto (800 px) cresce até um quadrado grande, sem passar do tamanho real
  const hp = progressOf(hero);
  const g = ease(clamp(hp / .75));
  const baseW = mobile ? vw * .56 : Math.max(220, vw * .24);
  const baseH = mobile ? vw * .76 : Math.max(300, Math.min(vh * .6, vw * .33));
  const end = Math.min(mobile ? vw * .92 : vw * .9, vh * .82, 820);
  heroMedia.style.width = `${lerp(baseW, end, g)}px`;
  heroMedia.style.height = `${lerp(baseH, end, g)}px`;
  const r = lerp(999, 20, clamp(g * 1.3));
  heroMedia.style.borderRadius = `${r}px ${r}px ${lerp(18, 20, g)}px ${lerp(18, 20, g)}px`;
  lineL.style.transform = `translate3d(${-g * 70}vw,0,0)`;
  lineR.style.transform = `translate3d(${g * 70}vw,0,0)`;
  kicker.style.opacity = hint.style.opacity = 1 - clamp(hp * 6);
  const cp = clamp((hp - .65) / .2);
  caption.style.opacity = cp;
  caption.style.transform = `translateY(${lerp(30, 0, cp)}px)`;

  // manifesto
  const mr = manifesto.getBoundingClientRect();
  const mp = clamp((vh * .85 - mr.top) / (mr.height + vh * .2));
  const lit = Math.floor(mp * words.length * 1.05);
  words.forEach((w, i) => w.classList.toggle('on', i < lit));

  // faixas
  const mq = m1.parentElement.getBoundingClientRect();
  if (mq.bottom > 0 && mq.top < vh) {
    const off = (vh - mq.top) * .35;
    m1.style.transform = `translate3d(${-off}px,0,0)`;
    m2.style.transform = `translate3d(${off - m2.scrollWidth * .35}px,0,0)`;
  }

  // horizontal
  const hsp = progressOf(hsec);
  track.style.transform = `translate3d(${-hsp * +hsec.dataset.dist}px,0,0)`;
  hProg.style.width = `${hsp * 100}%`;

  // processo
  const pr = pList.getBoundingClientRect();
  pFill.style.height = `${clamp((vh * .6 - pr.top) / pr.height) * 100}%`;

  // encomendas (parallax)
  const cr = cta.getBoundingClientRect();
  if (cr.bottom > 0 && cr.top < vh) {
    const k = (vh - cr.top) / (vh + cr.height);
    ctaMedia.style.transform = `translate3d(0,${lerp(-8, 8, k)}%,0) scale(${lerp(1.15, 1, k)})`;
  }
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { frame(); ticking = false; });
}

measure(); frame();
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => { measure(); frame(); });
addEventListener('load', () => { measure(); frame(); });
document.fonts && document.fonts.ready.then(() => { measure(); frame(); });

$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return;
  e.preventDefault(); t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}));
