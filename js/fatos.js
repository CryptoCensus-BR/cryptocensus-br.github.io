/* Facts of "CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub"
   (SBSeg 2026, WTICG, DOI 10.5753/sbseg_estendido.2026.29735). Values copied from the paper's LaTeX
   (results macros at the top of main.tex); "src" says the section. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'cryptocensus',
    title: 'CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub',
    venue: 'SBSeg 2026 (WTICG)',
    doi: '10.5753/sbseg_estendido.2026.29735',
    url: 'https://doi.org/10.5753/sbseg_estendido.2026.29735',
    code: 'https://github.com/CristhianKapelinski/cryptocensus',
    page: 'https://cristhiankapelinski.github.io/cryptocensus-page/',
    bibtex: String.raw`@inproceedings{kapelinski2026cryptocensus,
  author    = {Cristhian Kapelinski and Diego Kreutz},
  title     = {CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub},
  booktitle = {Anais Estendidos do XXVI Simp{\'o}sio Brasileiro de Ciberseguran{\c{c}}a},
  location  = {Arma{\c{c}}{\~a}o dos B{\'u}zios/RJ},
  year      = {2026},
  pages     = {456--468},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  doi       = {10.5753/sbseg_estendido.2026.29735},
  url       = {https://sol.sbc.org.br/index.php/sbseg_estendido/article/view/44497}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  frame: {                          // src: Census Design, Sampling frame and draw
    crawl: 12716568, drawn: 20000, determinate: 19977, scanned: 11962,
    unresolvedPct: 34.7, unresolvedCI: [34.1, 35.4],
    outOfScope: 1078, outOfScopeBreakdown: { tooLarge: 657, private: 192, noAmd64: 148, transient: 81 }
  },
  assets: {                         // src: Post-quantum readiness (the four groups add up to the total)
    total: 4211380, vulnerablePct: 100, postQuantum: 0,
    certsTrustStore: 3511725, certsOutsideTrust: 518668, keysOutsideTrust: 178455, keysTrustStore: 2532
  },
  pqc: {                            // src: Post-quantum readiness
    capableImages: 801, capablePct: 6.7, capableCI: [6.3, 7.2], oneIn: 15,   // "about one in fifteen" (abstract)
    detected: ['OpenSSL 3.5 or later', 'liboqs'], posQuantumAssets: 0
  },
  weak: {                           // src: Present-day weaknesses
    certsOutsideTrust: 518668, weakSigPct: 43, weakSigPctTrustStore: 32.3, md5OnlyPct: 1.9,
    rsaOutsideTrust: 591617, rsaUnder2048: 40720, rsaUnder2048Pct: 6.9, rsa512: 5552, factorCost: 75   // US dollars of cloud time
  },
  keys: {                           // src: Embedded keys and reuse
    keyFilesOutsideTrust: 178455, privateKeys: 37077, fingerprints: 7141, reusedFingerprints: 2412,
    topKeyImages: 4186, reusedPrivateKeys: 36,
    rsaModuli: 6116, sharedPrime: 4, sharedPrimeRatePct: 0.065, tlsHostsRatePct: 0.50
  },
  related: [
    { title: 'Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images', venue: 'arXiv 2026',
      paper: 'https://arxiv.org/abs/2608.02669', page: 'https://chimangoscan.github.io/chimangoscan-page/', code: 'https://github.com/ChimangoScan/chimangoscan' },
    { title: 'A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/os-census-page/assets/paper/os-census.pdf', page: 'https://chimangoscan.github.io/os-census-page/', code: 'https://github.com/ChimangoScan/os-census' },
    { title: 'A Uniform Random-Sample Security Measurement of Docker Hub Images', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/chimango-baseline-page/assets/paper/chimango-baseline.pdf', page: 'https://chimangoscan.github.io/chimango-baseline-page/', code: 'https://github.com/ChimangoScan/chimango-baseline' }
  ]
};
