// Result 3. Top: one private key is copied into three different images (schematic) while a block of 36 keys, the
// paper's count of private keys in operational paths that recur across images, lights up. Bottom: a haystack of
// 6,116 dots, one per RSA modulus, with 4 lit red. Zooming into two of them shows why they are lost. An RSA key is
// two secret primes multiplied, these keys share one, and comparing them reveals it (schematic). Counts are the paper's
// (Embedded keys and reuse).
import { ligar, esc, contar, semente } from './cap-base.js';

const DIC = {
  en: {
    n36: 'private keys in operational paths recur across distinct images',
    um: 'one private key', varias: 'different images', esquema: 'Schematic',
    n4: 'RSA moduli share a prime factor, which makes them fully recoverable', de: 'of',
    primos: 'An RSA key is two secret primes multiplied. If two keys share one, comparing them reveals it.',
    chaveA: 'key A', chaveB: 'key B', compartilhado: 'shared prime', recuperavel: 'recoverable',
    legenda: 'The block of 36 keys and the haystack of 6,116 dots are counts. The copies into three images and the two keys are drawings.',
    replay: 'Play again',
    dicaPonto: '<b>One RSA modulus.</b> <i>Four of the 6,116 share a prime.</i>', dicaVerm: '<b>This modulus shares a prime factor.</b> <i>It is fully recoverable.</i>',
    alt: (n) => `One private key is copied into three different images. A block of ${n.k} small keys stands for the ${n.k} private keys in operational paths that recur across distinct images. Below, a haystack of ${n.m} dots, one for each RSA modulus, with ${n.c} lit in red. Zooming into two of them, two keys share one secret prime factor. Comparing the keys reveals it, so both keys are fully recoverable.`,
  },
  pt: {
    n36: 'chaves privadas em caminhos operacionais se repetem em imagens distintas',
    um: 'uma chave privada', varias: 'imagens diferentes', esquema: 'Esquema',
    n4: 'módulos RSA compartilham um fator primo, o que os torna totalmente recuperáveis', de: 'de',
    primos: 'Uma chave RSA é o produto de dois primos secretos. Se duas chaves compartilham um, comparar as duas revela esse primo.',
    chaveA: 'chave A', chaveB: 'chave B', compartilhado: 'primo compartilhado', recuperavel: 'recuperável',
    legenda: 'O bloco de 36 chaves e o palheiro de 6.116 pontos são contagens. As cópias em três imagens e as duas chaves são desenhos.',
    replay: 'Ver de novo',
    dicaPonto: '<b>Um módulo RSA.</b> <i>Quatro dos 6.116 compartilham um primo.</i>', dicaVerm: '<b>Este módulo compartilha um fator primo.</b> <i>É totalmente recuperável.</i>',
    alt: (n) => `Uma chave privada é copiada em três imagens diferentes. Um bloco de ${n.k} chaves pequenas representa as ${n.k} chaves privadas em caminhos operacionais que se repetem em imagens distintas. Abaixo, um palheiro de ${n.m} pontos, um para cada módulo RSA, com ${n.c} acesos em vermelho. Ampliando dois deles, duas chaves compartilham um fator primo secreto. Comparar as chaves revela esse fator, e as duas chaves ficam totalmente recuperáveis.`,
  },
  es: {
    n36: 'claves privadas en rutas operativas se repiten en imágenes distintas',
    um: 'una clave privada', varias: 'imágenes diferentes', esquema: 'Esquema',
    n4: 'módulos RSA comparten un factor primo, lo que los hace totalmente recuperables', de: 'de',
    primos: 'Una clave RSA es el producto de dos primos secretos. Si dos claves comparten uno, compararlas lo revela.',
    chaveA: 'clave A', chaveB: 'clave B', compartilhado: 'primo compartido', recuperavel: 'recuperable',
    legenda: 'El bloque de 36 claves y el pajar de 6.116 puntos son conteos. Las copias en tres imágenes y las dos claves son dibujos.',
    replay: 'Ver otra vez',
    dicaPonto: '<b>Un módulo RSA.</b> <i>Cuatro de los 6.116 comparten un primo.</i>', dicaVerm: '<b>Este módulo comparte un factor primo.</b> <i>Es totalmente recuperable.</i>',
    alt: (n) => `Una clave privada se copia en tres imágenes distintas. Un bloque de ${n.k} claves pequeñas representa las ${n.k} claves privadas en rutas operativas que se repiten en imágenes distintas. Abajo, un pajar de ${n.m} puntos, uno por cada módulo RSA, con ${n.c} encendidos en rojo. Al ampliar dos de ellos, dos claves comparten un factor primo secreto. Compararlas lo revela, y las dos claves quedan totalmente recuperables.`,
  },
};

// four bittings, so the 36 keys are not all alike; the first one is the hero key
const BITS = ['M62 18v10M72 18v14M84 18v8M92 18v11', 'M58 18v12M68 18v8M80 18v13M91 18v9', 'M64 18v9M74 18v13M82 18v6M92 18v12', 'M60 18v11M70 18v7M78 18v12M90 18v10'];
const simbolo = (i) => `<symbol id="r3k${i}" viewBox="0 0 100 36"><circle class="k-a" cx="14" cy="18" r="10"/><path class="k-c" d="M25 18H97"/><path class="k-d" d="${BITS[i]}"/></symbol>`;

export function iniciar(figura, site) {
  const F = site.fatos;
  const NK = F.keys.reusedPrivateKeys, NM = F.keys.rsaModuli, NC = F.keys.sharedPrime;

  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W < 620 ? 'estreito' : 'largo'),
    texto: ({ t }) => ({ alt: t.alt({ k: site.fmt(NK), m: site.fmt(NM), c: site.fmt(NC) }), legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      const estreito = bucket === 'estreito';
      vista.innerHTML = `
        <svg class="r3-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${[0, 1, 2, 3].map(simbolo).join('')}</defs></svg>
        <span class="cc-esquema r3-esq">${esc(t.esquema)}</span>
        <div class="r3-a">
          <div class="r3-stat">
            <b class="cc-num r3-n36">${site.fmt(NK)}</b>
            <p>${esc(t.n36)}</p>
            <svg class="r3-trinta" aria-hidden="true" focusable="false"></svg>
          </div>
          <svg class="r3-cena" aria-hidden="true" focusable="false"></svg>
        </div>
        <div class="r3-b">
          <div class="r3-stat">
            <b class="r3-n4t"><span class="cc-num r3-n4">${site.fmt(NC)}</span> <small>${esc(t.de)}</small> <span class="cc-num r3-n6">${site.fmt(NM)}</span></b>
            <p>${esc(t.n4)}</p>
            <p class="r3-nota">${esc(t.primos)}</p>
          </div>
          <svg class="r3-palheiro" aria-hidden="true" focusable="false"></svg>
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;

      // --- the block of 36 keys
      const trinta = vista.querySelector('.r3-trinta');
      const kw = estreito ? 26 : 28, kh = 12, tw = 9 * (kw + 8) - 8, th = 4 * (kh + 5) - 5;
      trinta.setAttribute('viewBox', `0 0 ${tw} ${th}`); trinta.setAttribute('width', tw); trinta.setAttribute('height', th);
      let ks = '';
      for (let i = 0; i < 36; i++) {
        const c = i % 9, l = Math.floor(i / 9);
        ks += `<g class="r3-k36" transform="translate(${c * (kw + 8)} ${l * (kh + 5)})"><use href="#r3k${i % 4}" width="${kw}" height="${(kw * 0.36).toFixed(2)}" y="${((kh - kw * 0.36) / 2).toFixed(2)}"/></g>`;
      }
      trinta.innerHTML = ks;

      // --- the scene: one key, three images
      const cena = vista.querySelector('.r3-cena');
      const VW = Math.max(240, cena.clientWidth || 380), cH = estreito ? 44 : 50, gap = 14;
      const VH = 3 * cH + 2 * gap + 20 + 26;
      cena.setAttribute('viewBox', `0 0 ${VW} ${VH}`); cena.setAttribute('width', VW); cena.setAttribute('height', VH);
      const heroW = Math.min(124, VW * 0.34), hs = heroW / 100, heroH = 36 * hs;
      const blocoH = 3 * cH + 2 * gap, top = 10;
      const hx = 6, hy = top + blocoH / 2 - heroH / 2 - 4;
      const cW = Math.min(190, VW * 0.5), cx0 = VW - cW - 4;
      const pw = cW * 0.5, ph = pw * 0.36;
      let cs = '';
      const pontos = [];
      for (let i = 0; i < 3; i++) {
        const cy = top + i * (cH + gap), px = cx0 + 12, py = cy + (cH - ph) / 2;
        let corr = '';
        for (let x = px + pw + 12; x < cx0 + cW - 30; x += 7) corr += `M${x.toFixed(1)} ${cy + 6}V${cy + cH - 6}`;
        cs += `<g class="r3-cont"><rect class="cn-corpo" x="${cx0}" y="${cy}" width="${cW}" height="${cH}" rx="3"/>` +
          `<path class="cn-corr" d="${corr}"/><path class="cn-porta" d="M${cx0 + cW - 20} ${cy + 5}V${cy + cH - 5}M${cx0 + cW - 13} ${cy + 5}V${cy + cH - 5}"/>` +
          `<rect class="cn-placa" x="${px - 4}" y="${py - 4}" width="${pw + 8}" height="${ph + 8}" rx="2"/></g>`;
        pontos.push({ px, py });
      }
      cs += `<g class="r3-trilhas">${pontos.map((p, i) => {
        const x0 = hx + heroW * 0.97, y0 = hy + heroH / 2, x1 = p.px - 8, y1 = p.py + ph / 2;
        return `<path class="r3-trilha" d="M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0 + x1) / 2).toFixed(1)} ${(Math.min(y0, y1) - 34 - i * 4).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}"/>`;
      }).join('')}</g>`;
      cs += `<g class="r3-hero" transform="translate(${hx} ${hy}) scale(${hs})"><use href="#r3k0" width="100" height="36"/></g>`;
      cs += pontos.map(() => `<g class="r3-copia" opacity="0"><use href="#r3k0" width="100" height="36"/></g>`).join('');
      cs += `<text class="r3-rot" x="${hx + heroW / 2}" y="${hy + heroH + 22}" text-anchor="middle">${esc(t.um)}</text>`;
      cs += `<text class="r3-rot" x="${cx0 + cW / 2}" y="${top + blocoH + 24}" text-anchor="middle">${esc(t.varias)}</text>`;
      cena.innerHTML = cs;
      const copias = [...cena.querySelectorAll('.r3-copia')];
      const voo = pontos.map((p, i) => ({ p0: [hx, hy], p1: [p.px, p.py], c: [(hx + p.px) / 2, Math.min(hy, p.py) - 38 - i * 6], s0: hs, s1: pw / 100 }));
      const pousar = (i, a) => {
        const v = voo[i], u = 1 - a;
        const x = u * u * v.p0[0] + 2 * u * a * v.c[0] + a * a * v.p1[0], y = u * u * v.p0[1] + 2 * u * a * v.c[1] + a * a * v.p1[1];
        copias[i].setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(v.s0 + (v.s1 - v.s0) * a).toFixed(4)})`);
      };
      for (let i = 0; i < 3; i++) { pousar(i, 1); copias[i].setAttribute('opacity', 1); }

      // --- the haystack of 6,116 dots and the zoom
      const palh = vista.querySelector('.r3-palheiro');
      const VW2 = Math.max(240, palh.clientWidth || 400);
      const passo = Math.max(2.5, Math.min(3.5, VW2 / 150)), cols = Math.floor((VW2 - 6) / passo), linhas = Math.ceil(NM / cols);
      const hh = linhas * passo + 6, ax = estreito ? 60 : 76;
      const ay = hh + 62, by = ay + 46, bh = 22, fy0 = hh + 26;
      const VH2 = by + bh + 22;
      palh.setAttribute('viewBox', `0 0 ${VW2} ${VH2}`); palh.setAttribute('width', VW2); palh.setAttribute('height', VH2);
      let d = '';
      for (let i = 0; i < NM; i++) d += `M${(3 + (i % cols) * passo + passo / 2).toFixed(1)} ${(3 + Math.floor(i / cols) * passo + passo / 2).toFixed(1)}h0`;
      const alvo = [[0.17, 0.3], [0.4, 0.74], [0.62, 0.56], [0.86, 0.22]];
      const vermelhos = alvo.map(([fx, fy]) => {
        const c = Math.floor(fx * cols), l = Math.floor(fy * (linhas - 1));
        return { x: 3 + c * passo + passo / 2, y: 3 + l * passo + passo / 2 };
      });
      const wP = (VW2 - ax - (estreito ? 84 : 96)) * 0.34, wQ1 = (VW2 - ax - (estreito ? 84 : 96)) * 0.6, wQ2 = (VW2 - ax - (estreito ? 84 : 96)) * 0.5;
      let p = '';
      p += `<defs><clipPath id="r3-clip"><rect class="r3-clip-r" x="0" y="0" width="${VW2}" height="${hh}"/></clipPath></defs>`;
      p += `<g clip-path="url(#r3-clip)"><path class="ph-pontos" d="${d}"/></g>`;
      p += `<g class="ph-verm">${vermelhos.map((v, i) => `<g class="ph-v" data-i="${i}" transform="translate(${v.x.toFixed(1)} ${v.y.toFixed(1)})"><circle class="ph-anel" r="7.5"/><circle class="ph-pt" r="3.1"/></g>`).join('')}</g>`;
      const v1 = vermelhos[1], v2 = vermelhos[2];
      p += `<g class="ph-zoom"><path class="ph-linha" d="M${v1.x + 3} ${v1.y + 7}L2 ${fy0}M${v2.x + 3} ${v2.y + 7}L${VW2 - 2} ${fy0}"/><rect class="ph-moldura" x="2" y="${fy0}" width="${VW2 - 4}" height="${VH2 - fy0 - 2}" rx="3"/></g>`;
      // two keys as products of primes: the shared prime lines up in one column
      const bloco = (x, y, w, cls, letra) => `<g class="ph-bl ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="2"/><text x="${x + w / 2}" y="${y + bh / 2 + 5}" text-anchor="middle">${letra}</text></g>`;
      p += `<g class="ph-chaves">`;
      p += `<text class="ph-rot" x="${ax - 10}" y="${ay + bh / 2 + 5}" text-anchor="end">${esc(t.chaveA)}</text><text class="ph-rot" x="${ax - 10}" y="${by + bh / 2 + 5}" text-anchor="end">${esc(t.chaveB)}</text>`;
      p += `<g class="ph-A">${bloco(ax, ay, wP, 'ph-p', 'p')}<g class="ph-q">${bloco(ax + wP + 3, ay, wQ1, 'ph-o', 'q')}</g></g>`;
      p += `<g class="ph-B">${bloco(ax, by, wP, 'ph-p', 'p')}<g class="ph-q">${bloco(ax + wP + 3, by, wQ2, 'ph-o', 'r')}</g></g>`;
      p += `<path class="ph-colchete" d="M${ax} ${ay - 7}v-5h${wP}v5"/><text class="ph-rot ph-comp" x="${wP < 90 ? ax : ax + wP / 2}" y="${ay - 17}" text-anchor="${wP < 90 ? 'start' : 'middle'}">${esc(t.compartilhado)}</text>`;
      p += `<text class="ph-rot ph-rec" x="${VW2 - 12}" y="${ay + bh / 2 + 5}" text-anchor="end">${esc(t.recuperavel)}</text><text class="ph-rot ph-rec" x="${VW2 - 12}" y="${by + bh / 2 + 5}" text-anchor="end">${esc(t.recuperavel)}</text>`;
      p += `</g>`;
      palh.innerHTML = p;

      // tips
      const dica = vista.querySelector('.cc-dica');
      const mostrar = (el, html) => {
        dica.innerHTML = html; dica.hidden = false;
        const q = el.getBoundingClientRect(), v = vista.getBoundingClientRect();
        dica.style.left = (q.left - v.left + q.width / 2) + 'px'; dica.style.top = (q.top - v.top) + 'px';
        dica.style.transform = 'translate(-50%, calc(-100% - 10px))';
      };
      for (const g of palh.querySelectorAll('.ph-v')) {
        g.addEventListener('pointerenter', () => mostrar(g, t.dicaVerm)); g.addEventListener('pointerdown', () => mostrar(g, t.dicaVerm));
        g.addEventListener('pointerleave', () => { dica.hidden = true; });
      }

      return {
        n36: vista.querySelector('.r3-n36'), n4: vista.querySelector('.r3-n4'), n6: vista.querySelector('.r3-n6'),
        trinta: [...vista.querySelectorAll('.r3-k36')], conts: [...cena.querySelectorAll('.r3-cont')], hero: cena.querySelector('.r3-hero'),
        copias, pousar, rotA: [...cena.querySelectorAll('.r3-rot')], esq: vista.querySelector('.r3-esq'), trilhas: [...cena.querySelectorAll('.r3-trilha')],
        statA: vista.querySelector('.r3-a .r3-stat'), statB: vista.querySelector('.r3-b .r3-stat'),
        clip: palh.querySelector('.r3-clip-r'), pontos: palh.querySelector('.ph-pontos'), vermelhos: [...palh.querySelectorAll('.ph-v')],
        zoomL: palh.querySelector('.ph-linha'), zoomR: palh.querySelector('.ph-moldura'), zoom: palh.querySelector('.ph-zoom'),
        chaves: palh.querySelector('.ph-chaves'), blocosP: [...palh.querySelectorAll('.ph-p')], qs: [...palh.querySelectorAll('.ph-q')],
        comp: palh.querySelector('.ph-colchete'), compT: palh.querySelector('.ph-comp'), recs: [...palh.querySelectorAll('.ph-rec')],
        VW2, hh, voo, ax, wP,
      };
    },

    final({ refs }) {
      for (const q of refs.qs) { const b = q.getBBox(); q.setAttribute('transform', `translate(6 12) rotate(5 ${b.x} ${b.y + b.height / 2})`); }
      for (const b of refs.blocosP) b.classList.add('ph-quebrado');
    },

    animar({ gsap, refs }) {
      const fmt = (v) => site.fmt(v);
      const tl = gsap.timeline({ paused: true });
      // starting state
      gsap.set(refs.trinta, { opacity: 0 });
      gsap.set(refs.conts, { opacity: 0, x: 18 });
      gsap.set([refs.hero, ...refs.rotA, refs.statA, refs.esq], { opacity: 0 });
      for (const c of refs.copias) c.setAttribute('opacity', 0);
      gsap.set([refs.statB, refs.zoom, refs.comp, refs.compT, ...refs.recs, refs.chaves], { opacity: 0 });
      gsap.set(refs.vermelhos, { opacity: 0 });
      refs.clip.setAttribute('width', 0);
      refs.n36.textContent = fmt(0); refs.n4.textContent = fmt(0); refs.n6.textContent = fmt(0);

      // A. a private key is copied into different images
      tl.to(refs.esq, { opacity: 1, duration: 0.5 }, 0.2);
      tl.to(refs.statA, { opacity: 1, duration: 0.6 }, 0.1);
      tl.to(refs.hero, { opacity: 1, duration: 0.5 }, 0.3);
      tl.to(refs.rotA, { opacity: 1, duration: 0.5, stagger: 0.3 }, 0.5);
      tl.to(refs.conts, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12 }, 0.5);
      for (const tr of refs.trilhas) { const len = tr.getTotalLength(); tr.style.strokeDasharray = `${len}`; tr.style.strokeDashoffset = len; }
      refs.copias.forEach((c, i) => {
        const o = { a: 0 };
        tl.to(refs.trilhas[i], { strokeDashoffset: 0, duration: 0.7, ease: 'power1.inOut' }, 1.0 + i * 0.45);
        tl.set(c, { attr: { opacity: 1 } }, 1.2 + i * 0.45);
        tl.to(o, { a: 1, duration: 0.8, ease: 'power2.inOut', onUpdate: () => refs.pousar(i, o.a) }, 1.2 + i * 0.45);
      });
      tl.to(refs.trinta, { opacity: 1, duration: 0.25, stagger: 0.045 }, 1.0);
      contar(tl, refs.n36, NK, 1.0, 36 * 0.045 + 0.2, fmt, 'none');

      // B. the haystack, the four, and the zoom into two of them
      const b0 = 2.7;
      tl.to(refs.statB, { opacity: 1, duration: 0.6 }, b0);
      tl.to(refs.clip, { attr: { width: refs.VW2 }, duration: 1.6, ease: 'power1.inOut' }, b0 + 0.1);
      contar(tl, refs.n6, NM, b0 + 0.1, 1.6, fmt, 'power1.inOut');
      tl.to(refs.vermelhos, { opacity: 1, duration: 0.4, stagger: 0.2 }, b0 + 1.9);
      tl.fromTo(refs.vermelhos.map((g) => g.querySelector('.ph-anel')), { attr: { r: 24 }, opacity: 0 }, { attr: { r: 7.5 }, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'power2.out' }, b0 + 1.9);
      contar(tl, refs.n4, NC, b0 + 1.9, 0.8, fmt, 'none');
      tl.to(refs.zoom, { opacity: 1, duration: 0.6 }, b0 + 3.0);
      tl.to(refs.chaves, { opacity: 1, duration: 0.5 }, b0 + 3.3);
      tl.from(refs.chaves, { y: 8, duration: 0.5 }, b0 + 3.3);
      tl.to([refs.comp, refs.compT], { opacity: 1, duration: 0.5 }, b0 + 3.9);
      tl.to(refs.blocosP, { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut' }, b0 + 4.0);
      tl.call(() => refs.blocosP.forEach((b) => b.classList.add('ph-quebrado')), null, b0 + 4.25);
      tl.call(() => refs.blocosP.forEach((b) => b.classList.remove('ph-quebrado')), null, b0 + 0.05);
      tl.to(refs.qs, { x: 6, y: 12, rotation: 5, transformOrigin: '0% 50%', duration: 0.6, ease: 'power3.out', stagger: 0.12 }, b0 + 4.6);
      tl.to(refs.recs, { opacity: 1, duration: 0.5, stagger: 0.15 }, b0 + 5.0);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
