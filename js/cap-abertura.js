// Opening figure. Every Docker image of the census is one dot in a seed-head seal (11,962 dots, one per image).
// 801 of them light up brass, the images that ship a post-quantum-capable library (about one in fifteen). A green
// radar then sweeps the seal looking for a post-quantum key or certificate, and the ring in the middle, where those
// would be, stays empty. Counts are the paper's (Post-quantum readiness; abstract). Dot positions are arbitrary.
import { ligar, semente, esc, contar } from './cap-base.js';

const DIC = {
  en: {
    imagens: 'Docker images drawn at random. Each one is a dot.',
    ouro: 'ship a library that supports post-quantum algorithms, about one in fifteen.',
    zero: 'hold a post-quantum key or certificate.',
    anel: 'post-quantum keys or certificates',
    esquema: 'Schematic',
    legenda: 'Each dot is one of the 11,962 images, placed at random. Post-quantum cryptography is built to resist future quantum computers.',
    replay: 'Play again',
    dicaOuro: '<b>This image ships a post-quantum library.</b> <i>It holds no post-quantum key or certificate.</i>',
    dicaPlain: '<b>This image holds no post-quantum key or certificate.</b>',
    alt: (n) => `A seal made of ${n.img} dots, one for each Docker image in the census. ${n.ouro} of the dots are brass, the images that already ship a library supporting post-quantum algorithms, about one in fifteen. A radar sweeps the seal looking for a post-quantum key or certificate, and the ring at its centre stays empty. The count of images holding a post-quantum key or certificate is 0.`,
  },
  pt: {
    imagens: 'imagens do Docker sorteadas ao acaso. Cada uma é um ponto.',
    ouro: 'trazem uma biblioteca com suporte a algoritmos pós-quânticos, cerca de uma em quinze.',
    zero: 'contêm uma chave ou um certificado pós-quântico.',
    anel: 'chaves ou certificados pós-quânticos',
    esquema: 'Esquema',
    legenda: 'Cada ponto é uma das 11.962 imagens, posta em lugar aleatório. A criptografia pós-quântica é feita para resistir aos computadores quânticos do futuro.',
    replay: 'Ver de novo',
    dicaOuro: '<b>Esta imagem traz uma biblioteca pós-quântica.</b> <i>Não contém chave nem certificado pós-quântico.</i>',
    dicaPlain: '<b>Esta imagem não contém chave nem certificado pós-quântico.</b>',
    alt: (n) => `Um selo feito de ${n.img} pontos, um para cada imagem do Docker no censo. ${n.ouro} pontos são dourados, as imagens que já trazem uma biblioteca com suporte a algoritmos pós-quânticos, cerca de uma em quinze. Um radar varre o selo procurando uma chave ou um certificado pós-quântico, e o anel no centro continua vazio. O número de imagens com chave ou certificado pós-quântico é 0.`,
  },
  es: {
    imagens: 'imágenes de Docker elegidas al azar. Cada una es un punto.',
    ouro: 'traen una biblioteca que admite algoritmos poscuánticos, cerca de una de cada quince.',
    zero: 'contienen una clave o un certificado poscuántico.',
    anel: 'claves o certificados poscuánticos',
    esquema: 'Esquema',
    legenda: 'Cada punto es una de las 11.962 imágenes, puesta en un lugar al azar. La criptografía poscuántica está hecha para resistir a las computadoras cuánticas del futuro.',
    replay: 'Ver otra vez',
    dicaOuro: '<b>Esta imagen trae una biblioteca poscuántica.</b> <i>No contiene clave ni certificado poscuántico.</i>',
    dicaPlain: '<b>Esta imagen no contiene clave ni certificado poscuántico.</b>',
    alt: (n) => `Un sello hecho de ${n.img} puntos, uno por cada imagen de Docker del censo. ${n.ouro} puntos son dorados, las imágenes que ya traen una biblioteca que admite algoritmos poscuánticos, cerca de una de cada quince. Un radar recorre el sello buscando una clave o un certificado poscuántico, y el anillo del centro sigue vacío. La cantidad de imágenes con clave o certificado poscuántico es 0.`,
  },
};

const COR = { navy: '17, 38, 77', ouro: '185, 134, 44', pq: '23, 112, 90', regua: 'rgba(17, 38, 77, 0.32)' };
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

export function iniciar(figura, site) {
  const F = site.fatos;
  const N = F.frame.scanned, NOURO = F.pqc.capableImages;
  let canvas, ctx, S = 0, dpr = 1, dots = null, P = null, foco = 'todos', quente = -1;

  function geometria(tam) {
    const R = tam / 2 - Math.max(14, tam * 0.03), h = R * 0.3;
    const xs = new Float32Array(N), ys = new Float32Array(N), ang = new Float32Array(N);
    const area = Math.PI * (R * R - h * h) / N;
    for (let i = 0; i < N; i++) {
      const r = Math.sqrt(h * h + (R * R - h * h) * (i + 0.5) / N), a = i * GOLDEN;
      xs[i] = tam / 2 + r * Math.cos(a); ys[i] = tam / 2 + r * Math.sin(a);
      ang[i] = Math.atan2(ys[i] - tam / 2, xs[i] - tam / 2);
    }
    // 801 gold dots, chosen with a fixed seed; each pops at its own moment
    const rnd = semente(2026), idx = Array.from({ length: N }, (_, i) => i);
    for (let i = 0; i < NOURO; i++) { const j = i + Math.floor(rnd() * (N - i)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const ouro = new Uint8Array(N), atraso = new Float32Array(N);
    for (let k = 0; k < NOURO; k++) { ouro[idx[k]] = 1; atraso[idx[k]] = rnd() * 0.72; }
    return { R, h, xs, ys, ang, ouro, atraso, r: Math.sqrt(area) * 0.37, lista: idx.slice(0, NOURO) };
  }

  function desenhar() {
    if (!ctx || !dots) return;
    const { R, h, xs, ys, ang, ouro, atraso, r, lista } = dots;
    const c = S / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);
    // rim: two rings and a scale of ticks, like the edge of a medal
    ctx.globalAlpha = P.rim;
    ctx.strokeStyle = COR.regua; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(c, c, R + 7, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(c, c, R + 11.5, 0, 7); ctx.stroke();
    ctx.beginPath();
    for (let k = 0; k < 120; k++) {
      const a = k * Math.PI / 60, len = k % 10 === 0 ? 9 : (k % 5 === 0 ? 6 : 3.5);
      ctx.moveTo(c + (R + 12.5) * Math.cos(a), c + (R + 12.5) * Math.sin(a));
      ctx.lineTo(c + (R + 12.5 + len) * Math.cos(a), c + (R + 12.5 + len) * Math.sin(a));
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // all images, in navy
    const n = Math.floor(P.pontos * N);
    const baixa = foco === 'ouro' ? 0.2 : foco === 'zero' ? 0.32 : 1;
    ctx.fillStyle = `rgba(${COR.navy}, ${0.86 * baixa})`;
    ctx.beginPath();
    for (let i = 0; i < n; i++) { ctx.moveTo(xs[i] + r, ys[i]); ctx.arc(xs[i], ys[i], r, 0, 6.2832); }
    ctx.fill();

    // the gold ones
    if (P.ouro > 0) {
      for (let k = 0; k < lista.length; k++) {
        const i = lista[k];
        if (i >= n) continue;
        const s = Math.min(1, Math.max(0, (P.ouro - atraso[i]) / 0.28));
        if (s <= 0) continue;
        const ponto = 1 + 0.85 * Math.sin(Math.PI * s);
        const rr = r * 1.55 * ponto;
        if (s < 1) { ctx.fillStyle = `rgba(${COR.ouro}, ${0.35 * (1 - s)})`; ctx.beginPath(); ctx.arc(xs[i], ys[i], rr * 2.2, 0, 6.2832); ctx.fill(); }
        ctx.fillStyle = `rgba(${COR.ouro}, ${foco === 'zero' ? 0.5 : 1})`;
        ctx.beginPath(); ctx.arc(xs[i], ys[i], rr, 0, 6.2832); ctx.fill();
      }
    }

    // the radar, a green wedge that fades behind the beam
    if (P.radar > 0 && P.radar < 1 && P.radarA > 0) {
      const a = -Math.PI / 2 + P.radar * 2 * Math.PI, trilha = Math.PI * 0.42;
      if (ctx.createConicGradient) {
        const g = ctx.createConicGradient(a - trilha, c, c);
        const f = trilha / (2 * Math.PI);
        g.addColorStop(0, `rgba(${COR.pq}, 0)`); g.addColorStop(f, `rgba(${COR.pq}, ${0.34 * P.radarA})`);
        g.addColorStop(Math.min(0.999, f + 0.001), `rgba(${COR.pq}, 0)`); g.addColorStop(1, `rgba(${COR.pq}, 0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, R + 4, 0, 6.2832); ctx.arc(c, c, h - 7, 0, 6.2832, true); ctx.fill('evenodd');
      }
      ctx.strokeStyle = `rgba(${COR.pq}, ${0.9 * P.radarA})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(c + (h - 7) * Math.cos(a), c + (h - 7) * Math.sin(a)); ctx.lineTo(c + (R + 6) * Math.cos(a), c + (R + 6) * Math.sin(a)); ctx.stroke();
    }

    // the empty ring where post-quantum keys would be
    if (P.zero > 0) {
      ctx.strokeStyle = `rgba(${COR.pq}, ${foco === 'zero' ? 1 : 0.9})`; ctx.lineWidth = foco === 'zero' ? 3 : 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath(); ctx.arc(c, c, h - 7, -Math.PI / 2, -Math.PI / 2 + P.zero * 2 * Math.PI); ctx.stroke();
      ctx.setLineDash([]);
    }

    // the dot under the pointer
    if (quente >= 0) {
      ctx.strokeStyle = `rgba(${COR.navy}, 1)`; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(xs[quente], ys[quente], r * 3.6, 0, 6.2832); ctx.stroke();
    }
  }

  function dimensionar() {
    const caixa = canvas.parentElement;
    S = Math.round(caixa.clientWidth);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(S * dpr); canvas.height = Math.round(S * dpr);
    dots = geometria(S);
    caixa.classList.toggle('ab-compacto', S < 440);
  }

  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 760 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt({ img: site.fmt(N), ouro: site.fmt(NOURO) }), legenda: t.legenda }),

    montar({ vista, t }) {
      vista.innerHTML = `
        <div class="ab-grade">
          <ul class="ab-linhas">
            <li><button type="button" class="ab-linha ab-l-img" data-g="todos"><span class="ab-marca ab-m-img" aria-hidden="true"></span><b class="ab-n cc-num"></b><span class="ab-txt">${esc(t.imagens)}</span></button></li>
            <li><button type="button" class="ab-linha ab-l-ouro" data-g="ouro"><span class="ab-marca ab-m-ouro" aria-hidden="true"></span><b class="ab-n cc-num"></b><span class="ab-txt">${esc(t.ouro)}</span></button></li>
            <li><button type="button" class="ab-linha ab-l-zero" data-g="zero"><span class="ab-marca ab-m-zero" aria-hidden="true"></span><b class="ab-n cc-num"></b><span class="ab-txt">${esc(t.zero)}</span></button></li>
          </ul>
          <div class="ab-selo">
            <canvas aria-hidden="true"></canvas>
            <div class="ab-zero"><b class="cc-num">0</b><span>${esc(t.anel)}</span></div>
            <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
            <div class="cc-dica" role="tooltip" hidden></div>
          </div>
        </div>`;
      canvas = vista.querySelector('canvas'); ctx = canvas.getContext('2d');
      P = { rim: 1, pontos: 1, ouro: 1, radar: 0, radarA: 0, zero: 1 };
      dimensionar();
      const ns = [...vista.querySelectorAll('.ab-n')];
      ns[0].textContent = site.fmt(N); ns[1].textContent = site.fmt(NOURO); ns[2].textContent = site.fmt(0);

      // legend rows light up their group of dots
      foco = 'todos'; quente = -1;
      for (const b of vista.querySelectorAll('.ab-linha')) {
        const aceso = () => { foco = b.dataset.g; vista.classList.add('ab-foco-' + foco); desenhar(); };
        const apagado = () => { vista.classList.remove('ab-foco-' + foco); foco = 'todos'; desenhar(); };
        b.addEventListener('mouseenter', aceso); b.addEventListener('focus', aceso);
        b.addEventListener('mouseleave', apagado); b.addEventListener('blur', apagado);
        b.addEventListener('click', () => (foco === b.dataset.g && vista.classList.contains('ab-foco-' + foco) ? apagado() : aceso()));
      }
      // tip for the dot under the pointer
      const selo = vista.querySelector('.ab-selo'), dica = vista.querySelector('.cc-dica');
      const achar = (ev) => {
        const q = canvas.getBoundingClientRect(), x = (ev.clientX - q.left) * S / q.width, y = (ev.clientY - q.top) * S / q.height;
        let melhor = -1, d2 = Math.pow(dots.r * 4.2, 2);
        const n = Math.floor(P.pontos * N);
        for (let i = 0; i < n; i++) { const dx = dots.xs[i] - x, dy = dots.ys[i] - y, d = dx * dx + dy * dy; if (d < d2) { d2 = d; melhor = i; } }
        return melhor;
      };
      const mostrar = (ev) => {
        const i = achar(ev);
        if (i === quente) return;
        quente = i;
        if (i < 0) { dica.hidden = true; desenhar(); return; }
        const x = dots.xs[i] / S, y = dots.ys[i] / S;
        dica.innerHTML = dots.ouro[i] ? t.dicaOuro : t.dicaPlain;
        dica.hidden = false;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = (100 * y).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.62 ? '-88%' : x < 0.3 ? '-12%' : '-50%'}, ${y > 0.25 ? 'calc(-100% - 14px)' : '16px'})`;
        desenhar();
      };
      const esconder = () => { quente = -1; dica.hidden = true; desenhar(); };
      canvas.addEventListener('pointermove', mostrar);
      canvas.addEventListener('pointerdown', mostrar);
      canvas.addEventListener('pointerleave', esconder);
      selo.addEventListener('pointerleave', esconder);
      desenhar();
      return { ns, ring: vista.querySelector('.ab-zero'), linhas: [...vista.querySelectorAll('.ab-linha')], esquema: vista.querySelector('.ab-esquema') };
    },

    final({ refs }) {
      P = { rim: 1, pontos: 1, ouro: 1, radar: 0, radarA: 0, zero: 1 };
      refs.ns[0].textContent = site.fmt(N); refs.ns[1].textContent = site.fmt(NOURO); refs.ns[2].textContent = site.fmt(0);
      desenhar();
    },

    animar({ gsap, refs }) {
      const fmt = (v) => site.fmt(v);
      P = { rim: 0, pontos: 0, ouro: 0, radar: 0, radarA: 0, zero: 0 };
      const tl = gsap.timeline({ paused: true, onUpdate: desenhar });
      gsap.set(refs.linhas, { opacity: 0, x: -16 });
      gsap.set(refs.ring, { opacity: 0, scale: 0.7 });
      gsap.set(refs.esquema, { opacity: 0 });
      refs.ns[0].textContent = fmt(0); refs.ns[1].textContent = fmt(0); refs.ns[2].textContent = fmt(0);

      // 1. the rim and every image, from the middle outwards
      tl.to(P, { rim: 1, duration: 0.7, ease: 'power1.out' }, 0);
      tl.to(P, { pontos: 1, duration: 2.0, ease: 'power2.inOut' }, 0.2);
      tl.to(refs.linhas[0], { opacity: 1, x: 0, duration: 0.5 }, 0.3);
      contar(tl, refs.ns[0], N, 0.3, 2.0, fmt);
      tl.to(refs.esquema, { opacity: 1, duration: 0.5 }, 1.2);
      // 2. the ones that carry a post-quantum library light up
      tl.to(refs.linhas[1], { opacity: 1, x: 0, duration: 0.5 }, 2.5);
      tl.to(P, { ouro: 1, duration: 1.9, ease: 'none' }, 2.6);
      contar(tl, refs.ns[1], NOURO, 2.6, 1.9, fmt, 'none');
      // 3. the radar looks for post-quantum keys and finds none
      tl.to(refs.linhas[2], { opacity: 1, x: 0, duration: 0.5 }, 4.7);
      tl.to(P, { zero: 1, duration: 1.1, ease: 'power1.inOut' }, 4.7);
      tl.to(refs.ring, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.8)' }, 5.0);
      tl.to(P, { radarA: 1, duration: 0.3 }, 4.9);
      tl.to(P, { radar: 1, duration: 2.6, ease: 'none' }, 4.9);
      tl.to(P, { radarA: 0, duration: 0.4 }, 7.1);
      tl.fromTo(refs.ring.querySelector('b'), { scale: 1 }, { scale: 1.18, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.inOut', transformOrigin: '50% 60%' }, 7.55);
      desenhar();
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
