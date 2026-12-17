// Result 2. Top: one hundred certificates stand for the 518,668 certificates outside trust-store paths, one icon per
// percent, and the 43 with a SHA-1 or MD5 signature get a cracked red seal. Bottom: a ruler in bits. A key of 2048 bits
// grows to its mark, then a key of 512 bits grows, falls short of the mark and snaps. Numbers are the paper's
// (Present-day weaknesses). The $75 is the paper's figure for factoring a 512-bit key with cloud time.
import { ligar, esc, contar } from './cap-base.js';

const DIC = {
  en: {
    pct: 'signed with SHA-1 or MD5', de: 'of the 518,668 certificates outside trust stores',
    colisao: 'Collision attacks undermine what a signature is meant to prove.',
    n1: 'RSA keys outside trust stores are shorter than 2048 bits', n2: 'of them are exactly 512 bits',
    bits: 'bits', b2048: '2048 bits', b512: '512 bits', curta: 'shorter than 2048 bits',
    nota: 'A 512-bit key can be factored for as little as $75 of cloud time.',
    legenda: 'Each certificate icon is 1% of the 518,668 certificates outside trust stores. On the ruler, a key is as long as its size in bits.',
    replay: 'Play again',
    dicaF: '<b>Weak signature.</b> <i>SHA-1 or MD5.</i>', dicaN: '<b>Not signed with SHA-1 or MD5.</b>',
    alt: (n) => `One hundred certificate icons stand for the ${n.certs} certificates outside trust stores, one icon for each percent. 43 of them have a cracked red seal, because 43% are signed with SHA-1 or MD5. Below, a ruler in bits. A key of 2048 bits reaches the 2048 mark. A key of 512 bits falls far short of it and snaps. ${n.rsa} RSA keys outside trust stores are shorter than 2048 bits, ${n.k512} of them exactly 512 bits. A 512-bit key can be factored for as little as $75 of cloud time.`,
  },
  pt: {
    pct: 'assinados com SHA-1 ou MD5', de: 'dos 518.668 certificados fora dos repositórios de confiança',
    colisao: 'Ataques de colisão minam o que uma assinatura deveria provar.',
    n1: 'chaves RSA fora dos repositórios de confiança têm menos de 2048 bits', n2: 'delas têm exatamente 512 bits',
    bits: 'bits', b2048: '2048 bits', b512: '512 bits', curta: 'menos de 2048 bits',
    nota: 'Uma chave de 512 bits pode ser fatorada com apenas US$ 75 de tempo de nuvem.',
    legenda: 'Cada ícone de certificado é 1% dos 518.668 certificados fora dos repositórios de confiança. Na régua, a chave tem o comprimento do seu tamanho em bits.',
    replay: 'Ver de novo',
    dicaF: '<b>Assinatura fraca.</b> <i>SHA-1 ou MD5.</i>', dicaN: '<b>Sem assinatura SHA-1 ou MD5.</b>',
    alt: (n) => `Cem ícones de certificado representam os ${n.certs} certificados fora dos repositórios de confiança, um ícone para cada por cento. 43 deles têm um selo vermelho rachado, porque 43% são assinados com SHA-1 ou MD5. Abaixo, uma régua em bits. Uma chave de 2048 bits chega à marca de 2048. Uma chave de 512 bits fica muito aquém e se quebra. ${n.rsa} chaves RSA fora dos repositórios de confiança têm menos de 2048 bits, ${n.k512} delas exatamente 512 bits. Uma chave de 512 bits pode ser fatorada com apenas US$ 75 de tempo de nuvem.`,
  },
  es: {
    pct: 'firmados con SHA-1 o MD5', de: 'de los 518.668 certificados fuera de los almacenes de confianza',
    colisao: 'Los ataques de colisión socavan lo que una firma debe probar.',
    n1: 'claves RSA fuera de los almacenes de confianza tienen menos de 2048 bits', n2: 'de ellas tienen exactamente 512 bits',
    bits: 'bits', b2048: '2048 bits', b512: '512 bits', curta: 'menos de 2048 bits',
    nota: 'Una clave de 512 bits puede factorizarse con apenas US$ 75 de tiempo en la nube.',
    legenda: 'Cada icono de certificado es el 1% de los 518.668 certificados fuera de los almacenes de confianza. En la regla, la clave mide lo que indica su tamaño en bits.',
    replay: 'Ver otra vez',
    dicaF: '<b>Firma débil.</b> <i>SHA-1 o MD5.</i>', dicaN: '<b>Sin firma SHA-1 ni MD5.</b>',
    alt: (n) => `Cien iconos de certificado representan los ${n.certs} certificados fuera de los almacenes de confianza, un icono por cada por ciento. 43 de ellos tienen un sello rojo agrietado, porque el 43% está firmado con SHA-1 o MD5. Abajo, una regla en bits. Una clave de 2048 bits llega a la marca de 2048. Una clave de 512 bits queda muy corta y se rompe. ${n.rsa} claves RSA fuera de los almacenes de confianza tienen menos de 2048 bits, ${n.k512} de ellas exactamente 512 bits. Una clave de 512 bits puede factorizarse con apenas US$ 75 de tiempo en la nube.`,
  },
};

const SVGNS = 'http://www.w3.org/2000/svg';

// a certificate card, 22 x 17: frame, two lines of text and a seal. The weak one has a red frame and a cracked seal.
function certificado(fraco) {
  const c = fraco ? 'cw-f' : 'cw-n';
  return `<g class="${c}"><rect class="cw-q" x="0.5" y="0.5" width="21" height="16" rx="2"/>` +
    `<path class="cw-l" d="M4 5h8.5M4 8.6h6"/><circle class="cw-s" cx="16.6" cy="11.4" r="3.3"/>` +
    (fraco ? `<path class="cw-r" d="M15.4 8.9l1.5 1.7-1.4 1.3 1.7 1.9"/>` : '') + `</g>`;
}

// a key lying on its side, bit length drawn as shank length. a goes from 0 to 1 as the shank grows.
function chave(g, x0, y, comp, a, quebra) {
  const r = 11, ponta = x0 + r + comp * a;
  const dentes = (x) => `M${x - 8} ${y}v9M${x - 18} ${y}v6`;
  if (quebra > 0) {
    const meio = x0 + r + comp * a * 0.55;
    g.corpo1.setAttribute('d', `M${x0 + r} ${y}H${meio - 7}l5 -5l-3 6l6 -4`);
    g.corpo2.setAttribute('d', `M${meio + 10} ${y}l-4 5l5 -2l-3 -5M${meio + 10} ${y}H${ponta}${dentes(ponta)}`);
    g.metade.setAttribute('transform', `translate(${(quebra * 4).toFixed(2)} ${(quebra * 10).toFixed(2)}) rotate(${(quebra * 8).toFixed(2)} ${meio + 10} ${y})`);
    g.faisca.setAttribute('d', `M${meio + 1} ${y - 9}v-6M${meio - 7} ${y - 8}l-4 -4M${meio + 9} ${y - 8}l4 -4`);
    g.faisca.setAttribute('opacity', 1);
  } else {
    g.faisca.setAttribute('opacity', 0);
    g.corpo1.setAttribute('d', a > 0.02 ? `M${x0 + r} ${y}H${ponta}${dentes(ponta)}` : '');
    g.corpo2.setAttribute('d', '');
    g.metade.setAttribute('transform', '');
  }
  g.arco.setAttribute('opacity', Math.min(1, a * 6));
  return ponta;
}

function quebrar(texto, max) {
  const linhas = []; let atual = '';
  for (const p of texto.split(' ')) {
    if ((atual + ' ' + p).trim().length > max) { linhas.push(atual); atual = p; } else atual = (atual + ' ' + p).trim();
  }
  linhas.push(atual);
  return linhas;
}

export function iniciar(figura, site) {
  const F = site.fatos;
  const FRACOS = F.weak.weakSigPct;

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W < 600 ? 'estreito' : 'largo'),
    texto: ({ t }) => ({ alt: t.alt({ certs: site.fmt(F.weak.certsOutsideTrust), rsa: site.fmt(F.weak.rsaUnder2048), k512: site.fmt(F.weak.rsa512) }), legenda: t.legenda }),

    montar({ vista, W, t, bucket }) {
      let celulas = '';
      for (let i = 0; i < 100; i++) {
        const col = i % 10, lin = Math.floor(i / 10), fraco = i < FRACOS;
        celulas += `<g transform="translate(${1 + col * 26} ${1.5 + lin * 22})"><g class="cw" data-i="${i}" data-f="${fraco ? 1 : 0}">${certificado(false)}${fraco ? certificado(true) : ''}</g></g>`;
      }
      const estreito = bucket === 'estreito';
      const VW = Math.max(250, W - (estreito ? 36 : 56));
      vista.innerHTML = `
        <div class="r2-a">
          <svg class="r2-waffle" viewBox="0 0 262 224" width="262" height="224" aria-hidden="true" focusable="false">${celulas}</svg>
          <div class="r2-stat">
            <b class="r2-pct cc-num">${site.fmt(FRACOS)}%</b>
            <p class="r2-t1">${esc(t.pct)}</p>
            <p class="r2-t2">${esc(t.de)}</p>
            <p class="r2-t3">${esc(t.colisao)}</p>
          </div>
        </div>
        <div class="r2-b">
          <div class="r2-stats">
            <p><b class="cc-num r2-n1">${site.fmt(F.weak.rsaUnder2048)}</b><span>${esc(t.n1)}</span></p>
            <p><b class="cc-num r2-n2">${site.fmt(F.weak.rsa512)}</b><span>${esc(t.n2)}</span></p>
          </div>
          <svg class="r2-regua" aria-hidden="true" focusable="false"></svg>
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;

      // the ruler, drawn in pixels of its own width
      const regua = vista.querySelector('.r2-regua');
      const x0 = 30, folga = estreito ? 14 : 18, x2048 = VW - folga;
      const comp = (x2048 - x0 - 11);       // shank length that reaches the 2048 mark
      const c512 = comp / 4;                // 512 is a quarter of 2048, the paper's own sizes
      const y1 = estreito ? 62 : 58, y2 = estreito ? 128 : 116;
      const notaLinhas = estreito ? quebrar(t.nota, Math.floor((x2048 - x0) / 7.4)) : [t.nota];
      const yNota = y2 + (estreito ? 56 : 40), yEixo = yNota + (notaLinhas.length - 1) * 18 + 34, VH = yEixo + 38;
      regua.setAttribute('viewBox', `0 0 ${VW} ${VH}`); regua.setAttribute('width', VW); regua.setAttribute('height', VH);
      const xb = (b) => x0 + 11 + (x2048 - x0 - 11) * b / 2048;
      let s = '';
      // axis, ticks and the 2048 mark
      s += `<g class="rg-eixo"><line class="rg-linha" x1="${x0 + 11}" x2="${x2048}" y1="${yEixo}" y2="${yEixo}"/>`;
      for (const b of [0, 512, 1024, 1536, 2048]) {
        const grande = b === 0 || b === 512 || b === 2048;
        s += `<line class="rg-marca" x1="${xb(b)}" x2="${xb(b)}" y1="${yEixo}" y2="${yEixo + (grande ? 8 : 5)}"/>`;
        if (grande) s += `<text class="rg-tick" x="${xb(b)}" y="${yEixo + 25}" text-anchor="${b === 0 ? 'start' : b === 2048 ? 'end' : 'middle'}">${b}</text>`;
      }
      s += `<text class="rg-tit" x="${xb(1024)}" y="${yEixo + 25}" text-anchor="middle">${esc(t.bits)}</text></g>`;
      s += `<line class="rg-guia" x1="${xb(2048)}" x2="${xb(2048)}" y1="${y1 - 26}" y2="${yEixo}"/>`;
      // the two keys
      const molde = (cls) => `<g class="rg-chave ${cls}"><circle class="rg-arco" cx="${x0}" cy="0" r="9"/><path class="rg-fa" opacity="0"/><path class="rg-c1"/><g class="rg-metade"><path class="rg-c2"/></g></g>`;
      s += `<g class="rg-k1" data-y="${y1}">${molde('rg-ok')}</g><g class="rg-k2" data-y="${y2}">${molde('rg-mau')}</g>`;
      s += `<text class="rg-rot rg-rot-ok" x="${xb(2048) - 5}" y="${y1 - 14}" text-anchor="end">${esc(t.b2048)}</text>`;
      s += `<text class="rg-rot rg-rot-mau" x="${xb(512)}" y="${y2 - 24}" text-anchor="end">${esc(t.b512)}</text>`;
      s += `<line class="rg-falta" x1="${xb(512) + 6}" x2="${xb(2048)}" y1="${y2}" y2="${y2}"/>`;
      s += `<text class="rg-rot rg-rot-curta" x="${(xb(512) + xb(2048)) / 2 + 3}" y="${y2 - 24}" text-anchor="middle">${esc(t.curta)}</text>`;
      const xNota = estreito ? x0 : x2048 - 6;
      s += `<text class="rg-nota" x="${xNota}" y="${yNota}" text-anchor="${estreito ? 'start' : 'end'}">${notaLinhas.map((l, k) => `<tspan x="${xNota}" dy="${k ? 18 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
      regua.innerHTML = s;
      // each key's parts get a y of their own
      const partes = (k, y) => {
        const el = regua.querySelector(`.rg-k${k}`);
        const gr = el.querySelector('.rg-chave');
        gr.setAttribute('transform', `translate(0 ${y})`);
        return { arco: gr.querySelector('.rg-arco'), corpo1: gr.querySelector('.rg-c1'), corpo2: gr.querySelector('.rg-c2'), metade: gr.querySelector('.rg-metade'), faisca: gr.querySelector('.rg-fa') };
      };
      const k1 = partes(1, y1), k2 = partes(2, y2);
      const geo = { x0, comp, c512, y1, y2 };
      // keys are drawn at y = 0 inside their translated group
      const desenhar = (K, a, q) => chave(K, x0, 0, K === k1 ? comp : c512, a, q);
      desenhar(k1, 1, 0); desenhar(k2, 1, 0);

      // tips on the certificates
      const dica = vista.querySelector('.cc-dica');
      const sv = vista.querySelector('.r2-waffle');
      const mostrar = (el) => {
        const f = el.dataset.f === '1';
        dica.innerHTML = f ? t.dicaF : t.dicaN;
        dica.hidden = false;
        const q = el.getBoundingClientRect(), v = vista.getBoundingClientRect();
        dica.style.left = (q.left - v.left + q.width / 2) + 'px'; dica.style.top = (q.top - v.top) + 'px';
        dica.style.transform = 'translate(-50%, calc(-100% - 10px))';
      };
      sv.addEventListener('pointerover', (e) => { const c = e.target.closest('.cw'); if (c) mostrar(c); });
      sv.addEventListener('pointerdown', (e) => { const c = e.target.closest('.cw'); if (c) mostrar(c); });
      sv.addEventListener('pointerleave', () => { dica.hidden = true; });

      return {
        celulas: [...vista.querySelectorAll('.cw')], fracas: [...vista.querySelectorAll('.cw-f')],
        pct: vista.querySelector('.r2-pct'), n1: vista.querySelector('.r2-n1'), n2: vista.querySelector('.r2-n2'),
        stat: vista.querySelector('.r2-stat'), stats: [...vista.querySelectorAll('.r2-stats p')],
        regua, k1, k2, desenhar, geo,
        eixo: regua.querySelector('.rg-eixo'), guia: regua.querySelector('.rg-guia'),
        rotOk: regua.querySelector('.rg-rot-ok'), rotMau: regua.querySelector('.rg-rot-mau'), rotCurta: regua.querySelector('.rg-rot-curta'),
        falta: regua.querySelector('.rg-falta'), nota: regua.querySelector('.rg-nota'),
        k2g: regua.querySelector('.rg-k2'),
      };
    },

    final({ refs }) {
      for (const c of refs.fracas) c.style.opacity = 1;
      refs.desenhar(refs.k1, 1, 0); refs.desenhar(refs.k2, 1, 1);
    },

    animar({ gsap, refs }) {
      const fmt = (v) => site.fmt(v);
      const tl = gsap.timeline({ paused: true });
      const p1 = { a: 0 }, p2 = { a: 0, q: 0 };
      refs.desenhar(refs.k1, 0, 0); refs.desenhar(refs.k2, 0, 0);
      gsap.set(refs.fracas, { opacity: 0, transformOrigin: '50% 50%' });
      gsap.set([refs.stats[0], refs.stats[1]], { opacity: 0, y: 8 });
      gsap.set([refs.rotOk, refs.rotMau, refs.rotCurta, refs.nota, refs.guia, refs.falta], { opacity: 0 });
      gsap.set(refs.eixo, { opacity: 0 });
      const faltaX2 = refs.falta.getAttribute('x2'), faltaX1 = refs.falta.getAttribute('x1');

      // A. one hundred certificates, then the weak ones are stamped
      tl.from(refs.celulas, { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(1.8)', stagger: { each: 0.012, grid: [10, 10], from: 'start' } }, 0.1);
      tl.from(refs.stat, { opacity: 0, x: 14, duration: 0.6 }, 0.6);
      const marca = 1.7, passo = 0.032;
      tl.fromTo(refs.fracas, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out', stagger: passo }, marca);
      contar(tl, refs.pct, FRACOS, marca, passo * FRACOS + 0.1, (v) => fmt(v) + '%', 'none');

      // B. the ruler: a 2048-bit key reaches its mark, a 512-bit key falls short and snaps
      const b0 = marca + passo * FRACOS * 0.55 + 0.35;
      tl.to(refs.eixo, { opacity: 1, duration: 0.5 }, b0);
      tl.to(refs.guia, { opacity: 1, duration: 0.5 }, b0 + 0.2);
      tl.to(p1, { a: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: () => refs.desenhar(refs.k1, p1.a, 0) }, b0 + 0.3);
      tl.to(refs.rotOk, { opacity: 1, duration: 0.4 }, b0 + 1.3);
      tl.to(refs.stats[0], { opacity: 1, y: 0, duration: 0.5 }, b0 + 1.6);
      contar(tl, refs.n1, F.weak.rsaUnder2048, b0 + 1.6, 1.3, fmt);
      tl.to(p2, { a: 1, duration: 0.8, ease: 'power2.out', onUpdate: () => refs.desenhar(refs.k2, p2.a, 0) }, b0 + 2.1);
      tl.to(refs.rotMau, { opacity: 1, duration: 0.4 }, b0 + 2.7);
      tl.fromTo(refs.falta, { attr: { x2: faltaX1 }, opacity: 0.85 }, { attr: { x2: faltaX2 }, opacity: 0.85, duration: 0.8, ease: 'power1.inOut', immediateRender: false }, b0 + 2.9);
      tl.to(refs.rotCurta, { opacity: 1, duration: 0.4 }, b0 + 3.3);
      tl.to(p2, { q: 1, duration: 0.45, ease: 'power3.out', onUpdate: () => refs.desenhar(refs.k2, 1, p2.q) }, b0 + 3.9);
      tl.to(refs.stats[1], { opacity: 1, y: 0, duration: 0.5 }, b0 + 3.9);
      contar(tl, refs.n2, F.weak.rsa512, b0 + 3.9, 1.0, fmt);
      tl.to(refs.nota, { opacity: 1, duration: 0.6 }, b0 + 4.5);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
