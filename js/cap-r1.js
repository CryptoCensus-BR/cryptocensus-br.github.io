// Result 1. A field of padlocks stands for the 4,211,380 certificates and key files (each lock stands for many files,
// so the field is a schematic). A wave from a quantum computer sweeps over it and every lock springs open and turns
// red, because all of them are quantum-vulnerable. The lane for post-quantum files, on the right, stays empty.
// Counts are the paper's (abstract; Post-quantum readiness). The number of locks is not data.
import { ligar, esc, contar, semente } from './cap-base.js';

const DIC = {
  en: {
    total: 'certificates and key files found in the images',
    vuln: 'quantum-vulnerable', pq: 'post-quantum', esquema: 'Schematic', origem: 'quantum computer',
    legenda: 'Each lock stands for many of the files. The wave is a quantum computer large enough to break them, once one exists.',
    replay: 'Play again',
    dicaLock: '<b>Quantum-vulnerable.</b> <i>One lock stands for many files.</i>',
    dicaLane: '<b>Post-quantum files found.</b> <i>None among the 4,211,380.</i>',
    alt: (n) => `A field of padlocks stands for the ${n} certificates and key files found in the images. A wave from a quantum computer sweeps across the field and every padlock springs open and turns red, because all of them are quantum-vulnerable, 100%. A separate lane for post-quantum keys and certificates stays empty. The count is 0.`,
  },
  pt: {
    total: 'certificados e arquivos de chave encontrados nas imagens',
    vuln: 'vulneráveis à computação quântica', pq: 'pós-quânticos', esquema: 'Esquema', origem: 'computador quântico',
    legenda: 'Cada cadeado representa muitos dos arquivos. A onda é um computador quântico grande o bastante para quebrá-los, quando existir um.',
    replay: 'Ver de novo',
    dicaLock: '<b>Vulnerável à computação quântica.</b> <i>Um cadeado representa muitos arquivos.</i>',
    dicaLane: '<b>Arquivos pós-quânticos encontrados.</b> <i>Nenhum entre os 4.211.380.</i>',
    alt: (n) => `Um campo de cadeados representa os ${n} certificados e arquivos de chave encontrados nas imagens. Uma onda de um computador quântico varre o campo e todos os cadeados se abrem e ficam vermelhos, porque todos são vulneráveis à computação quântica, 100%. Uma faixa separada para chaves e certificados pós-quânticos continua vazia. A contagem é 0.`,
  },
  es: {
    total: 'certificados y archivos de clave encontrados en las imágenes',
    vuln: 'vulnerables a la computación cuántica', pq: 'poscuánticos', esquema: 'Esquema', origem: 'computadora cuántica',
    legenda: 'Cada candado representa muchos de los archivos. La onda es una computadora cuántica lo bastante grande para romperlos, cuando exista una.',
    replay: 'Ver otra vez',
    dicaLock: '<b>Vulnerable a la computación cuántica.</b> <i>Un candado representa muchos archivos.</i>',
    dicaLane: '<b>Archivos poscuánticos encontrados.</b> <i>Ninguno entre los 4.211.380.</i>',
    alt: (n) => `Un campo de candados representa los ${n} certificados y archivos de clave encontrados en las imágenes. Una onda de una computadora cuántica recorre el campo y todos los candados se abren y se ponen rojos, porque todos son vulnerables a la computación cuántica, 100%. Una franja aparte para claves y certificados poscuánticos sigue vacía. El conteo es 0.`,
  },
};

const NAVY = [17, 38, 77], ROJO = [179, 36, 31], VERDE = '23, 112, 90';
const mezcla = (a, b, s) => a.map((v, i) => Math.round(v + (b[i] - v) * s));

export function iniciar(figura, site) {
  const N = site.fatos.assets.total;
  let canvas, ctx, W = 0, H = 0, dpr = 1, g = null, P = null, quente = null;

  function geometria(largura) {
    const estreito = largura < 560;
    const cell = estreito ? 14 : Math.max(16, Math.min(20, largura / 44));
    const alt = estreito ? 300 : Math.round(largura * 0.4);
    const ox = estreito ? 20 : 34, oy = alt / 2;
    const gx0 = ox + (estreito ? 24 : 40);
    const faixaCols = estreito ? 2 : 3;
    const faixaL = faixaCols * cell + 14;
    const faixaX = largura - faixaL - 4;
    const gx1 = faixaX - 16;
    const cols = Math.max(4, Math.floor((gx1 - gx0 - cell / 2) / cell)), linhas = Math.max(4, Math.floor((alt - 18) / cell));
    const gy0 = (alt - linhas * cell) / 2, gxa = gx0 + ((gx1 - gx0) - cols * cell - cell / 2) / 2;
    const xs = [], ys = [], ds = [], tam = [];
    const rnd = semente(11);
    for (let j = 0; j < linhas; j++) for (let i = 0; i < cols; i++) {
      const x = gxa + (i + 0.5) * cell + (j % 2) * cell / 2, y = gy0 + (j + 0.5) * cell;
      xs.push(x); ys.push(y); ds.push(Math.hypot(x - ox, y - oy)); tam.push(0.9 + 0.2 * rnd());
    }
    const fx = [], fy = [];
    for (let j = 0; j < linhas; j++) for (let i = 0; i < faixaCols; i++) {
      fx.push(faixaX + 7 + (i + 0.5) * cell); fy.push(gy0 + (j + 0.5) * cell);
    }
    const maxD = Math.max(...ds);
    return { largura, alt, cell, c: cell * 0.86, ox, oy, xs, ys, ds, tam, fx, fy, faixaX, gxa, gxb: gxa + cols * cell + cell / 2, maxD, banda: cell * 3.4 };
  }

  function cadeado(x, y, c, abre, estilo) {
    const bw = c * 0.66, bh = c * 0.5, topoCorpo = y - c * 0.02;
    const sw = bw * 0.62, r = sw / 2, topo = topoCorpo - c * 0.3 - r;
    ctx.lineWidth = Math.max(1.3, c * 0.13);
    ctx.beginPath();
    ctx.moveTo(x - r, topoCorpo + 1);
    ctx.lineTo(x - r, topo + r);
    ctx.arc(x, topo + r, r, Math.PI, 0);
    ctx.lineTo(x + r, topoCorpo + 1 - abre * c * 0.24);
    ctx.stroke();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - bw / 2, topoCorpo, bw, bh, c * 0.1); else ctx.rect(x - bw / 2, topoCorpo, bw, bh);
    if (estilo === 'cheio') ctx.fill(); else ctx.stroke();
  }

  function desenhar() {
    if (!ctx || !g) return;
    const { c, ox, oy, xs, ys, ds, fx, fy, banda, maxD } = g;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const R = P.onda * (maxD + banda + 30);

    // the wave: a soft glow behind the front and three thin crests
    if (P.onda > 0 && P.onda < 1) {
      const gr = ctx.createRadialGradient(ox, oy, Math.max(0, R - banda * 1.6), ox, oy, R + 4);
      gr.addColorStop(0, 'rgba(179, 36, 31, 0)'); gr.addColorStop(0.85, 'rgba(179, 36, 31, 0.12)'); gr.addColorStop(1, 'rgba(179, 36, 31, 0)');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(179, 36, 31, 0.7)';
      for (let k = 0; k < 3; k++) {
        ctx.lineWidth = 2.1 - k * 0.6; ctx.globalAlpha = 0.85 - k * 0.25;
        ctx.beginPath(); ctx.arc(ox, oy, Math.max(0.1, R - k * 13), 0, 6.2832); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // the lane for post-quantum files, empty
    if (P.faixa > 0) {
      ctx.globalAlpha = P.faixa;
      ctx.strokeStyle = `rgba(${VERDE}, 0.9)`; ctx.setLineDash([2.5, 2.5]);
      for (let i = 0; i < fx.length; i++) cadeado(fx[i], fy[i], c, 0, 'vazio');
      ctx.setLineDash([5, 5]); ctx.lineWidth = 1.2; ctx.strokeStyle = `rgba(${VERDE}, 0.55)`;
      ctx.beginPath(); ctx.moveTo(g.faixaX - 4, 8); ctx.lineTo(g.faixaX - 4, H - 8); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }

    // the field of locks
    const ate = g.gxa + P.campo * (g.gxb - g.gxa + 40);
    for (let i = 0; i < xs.length; i++) {
      const aparece = Math.min(1, Math.max(0, (ate - xs[i]) / 40));
      if (aparece <= 0) continue;
      const s = Math.min(1, Math.max(0, (R - ds[i]) / banda));
      const cor = mezcla(NAVY, ROJO, Math.min(1, s * 1.4)), a = (0.82 + 0.1 * s) * aparece;
      if (s > 0 && s < 1) {
        ctx.fillStyle = `rgba(179, 36, 31, ${0.22 * Math.sin(Math.PI * s)})`;
        ctx.beginPath(); ctx.arc(xs[i], ys[i], c * 0.95, 0, 6.2832); ctx.fill();
      }
      ctx.strokeStyle = `rgba(${cor[0]}, ${cor[1]}, ${cor[2]}, ${a})`; ctx.fillStyle = ctx.strokeStyle;
      cadeado(xs[i], ys[i], c * g.tam[i], s, 'cheio');
    }

    // the quantum computer, an atom at the left edge
    ctx.globalAlpha = Math.min(1, P.campo * 3 + 0.0);
    ctx.strokeStyle = 'rgba(17, 38, 77, 0.9)'; ctx.fillStyle = 'rgba(17, 38, 77, 1)'; ctx.lineWidth = 1.3;
    const ra = g.cell * 1.25;
    for (let k = 0; k < 3; k++) {
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(P.giro + k * Math.PI / 3);
      ctx.beginPath(); ctx.ellipse(0, 0, ra, ra * 0.38, 0, 0, 6.2832); ctx.stroke();
      ctx.beginPath(); ctx.arc(ra * Math.cos(P.giro * 2 + k * 2), ra * 0.38 * Math.sin(P.giro * 2 + k * 2), 2.1, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = P.onda > 0 ? 'rgba(179, 36, 31, 1)' : 'rgba(17, 38, 77, 1)';
    ctx.beginPath(); ctx.arc(ox, oy, 3.8, 0, 6.2832); ctx.fill();
    ctx.globalAlpha = 1;
  }

  function dimensionar(placa, largura) {
    g = geometria(largura);
    W = g.largura; H = g.alt;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.aspectRatio = `${W} / ${H}`;
  }

  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC,
    bucket: (L) => (L < 560 ? 'estreito' : 'largo'),
    texto: ({ t }) => ({ alt: t.alt(site.fmt(N)), legenda: t.legenda }),

    montar({ vista, W: largura, t }) {
      vista.innerHTML = `
        <div class="r1-cab">
          <div class="r1-total"><b class="cc-num r1-n">${site.fmt(N)}</b><span>${esc(t.total)}</span></div>
          <div class="r1-chips">
            <span class="r1-chip r1-c-vuln"><i aria-hidden="true"></i><b class="cc-num r1-pct">${site.fmt(100)}%</b><span>${esc(t.vuln)}</span></span>
            <span class="r1-chip r1-c-pq"><i aria-hidden="true"></i><b class="cc-num">${site.fmt(0)}</b><span>${esc(t.pq)}</span></span>
          </div>
        </div>
        <div class="r1-placa cc-placa">
          <canvas aria-hidden="true"></canvas>
          <span class="cc-esquema r1-esq">${esc(t.esquema)}</span>
          <span class="r1-origem">${esc(t.origem)}</span>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>`;
      const placa = vista.querySelector('.r1-placa');
      canvas = vista.querySelector('canvas'); ctx = canvas.getContext('2d');
      dimensionar(placa, Math.max(240, placa.clientWidth - 2));
      const origem = vista.querySelector('.r1-origem');
      origem.style.left = (100 * g.ox / W).toFixed(2) + '%'; origem.style.top = `calc(${(100 * g.oy / H).toFixed(2)}% + ${Math.round(g.cell * 1.7)}px)`;
      P = { campo: 1, faixa: 1, onda: 1.001, giro: 0 };
      // tip on hover or tap
      const dica = vista.querySelector('.cc-dica');
      const ler = (ev) => {
        const q = canvas.getBoundingClientRect(), x = (ev.clientX - q.left) * W / q.width, y = (ev.clientY - q.top) * H / q.height;
        if (x > g.faixaX - 4) return { tipo: 'lane', x, y };
        const dx = x - g.ox, dy = y - g.oy;
        if (x > g.gxa - 2 && x < g.gxb + 2) return { tipo: 'lock', x, y };
        return null;
      };
      const mostrar = (ev) => {
        const r = ler(ev);
        if (!r) { dica.hidden = true; return; }
        dica.innerHTML = r.tipo === 'lane' ? t.dicaLane : t.dicaLock;
        dica.hidden = false;
        const px = r.x / W, py = r.y / H;
        dica.style.left = `calc(${(100 * px).toFixed(2)}% + 6px)`; dica.style.top = `calc(${(100 * py).toFixed(2)}% + 6px)`;
        dica.style.transform = `translate(${px > 0.55 ? '-100%' : '0'}, ${py > 0.5 ? 'calc(-100% - 18px)' : '12px'})`;
      };
      canvas.addEventListener('pointermove', mostrar);
      canvas.addEventListener('pointerdown', mostrar);
      canvas.addEventListener('pointerleave', () => { dica.hidden = true; });
      desenhar();
      return { n: vista.querySelector('.r1-n'), pct: vista.querySelector('.r1-pct'), chips: [...vista.querySelectorAll('.r1-chip')], esq: vista.querySelector('.r1-esq'), origem };
    },

    final() { P = { campo: 1, faixa: 1, onda: 1.001, giro: 0 }; desenhar(); },

    animar({ gsap, refs }) {
      P = { campo: 0, faixa: 0, onda: 0, giro: 0 };
      const fmt = (v) => site.fmt(v);
      const tl = gsap.timeline({ paused: true, onUpdate: desenhar });
      gsap.set(refs.chips, { opacity: 0, y: 8 });
      gsap.set([refs.esq, refs.origem], { opacity: 0 });
      tl.to(refs.origem, { opacity: 1, duration: 0.6 }, 0.6);
      contar(tl, refs.n, N, 0.1, 1.9, fmt);
      contar(tl, refs.pct, 100, 2.1, 3.4, (v) => fmt(v) + '%', 'none');
      tl.to(P, { campo: 1, duration: 1.7, ease: 'power2.inOut' }, 0.1);
      tl.to(P, { faixa: 1, duration: 0.8 }, 1.3);
      tl.to(refs.esq, { opacity: 1, duration: 0.5 }, 1.4);
      tl.to(refs.chips[1], { opacity: 1, y: 0, duration: 0.5 }, 1.6);
      tl.to(refs.chips[0], { opacity: 1, y: 0, duration: 0.5 }, 2.1);
      tl.to(P, { onda: 1.001, duration: 3.6, ease: 'power1.inOut' }, 2.1);
      tl.to(P, { giro: Math.PI * 2, duration: 5.8, ease: 'none' }, 0);
      tl.fromTo(refs.chips[0].querySelector('b'), { scale: 1 }, { scale: 1.15, duration: 0.3, yoyo: true, repeat: 1, transformOrigin: '50% 60%' }, 5.7);
      desenhar();
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
