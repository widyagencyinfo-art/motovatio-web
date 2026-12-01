// Motovatio — PRECIOS. Es el único archivo que hay que tocar cuando Jorge manda la foto del A4 de precios:
// se cambia aquí la cifra y cambian a la vez la web y los carteles de la tienda (carteles.html).
//   pvp       = precio guía, en euros, sin ayudas
//   conAyudas = precio con la deducción del 15 % del IRPF (LIRPF DA 58.ª, compras hasta el 31-12-2026) · irpf = cuánto se recupera en la renta
//   1-dic-2026 (Darío): SIN Plan Auto+. No quedan fondos: se puede solicitar y se queda en lista de reserva (por eso no se descuenta del precio).
//   IRPF: motos L3e de más de 45 km/h y como mucho 12.100 € con IVA, y cuadriciclos (Silence S04). Ciclomotores (L1e): no.
//   Para recalcular: node ~/motovatio-bot/scripts/ayudas.mjs (si cambia un pvp).
// Un modelo sin línea (o con la línea comentada) sale como «Precio a consultar».

// se suma a todas las motos y sale en pequeño debajo de cada precio
window.GASTOS = { eur: 300, txt: 'matriculación, preentrega y transporte', especiales: { 'silence-s04-l6e': 450, 'silence-s04-l6e-vivo': 450, 'silence-s04-l7e-plus': 450, 'silence-s04-customized': 450 } };

window.PRECIOS = {
  // Silence
  'silence-s01': { pvp: 4190, conAyudas: 3561, irpf: 629, ayudaTxt: 'con la deducción del IRPF' }, // S01 L3e
  'silence-s01plus': { pvp: 4990, conAyudas: 4241, irpf: 749, ayudaTxt: 'con la deducción del IRPF' }, // S01+ L3e
  'silence-s02-l1e': { pvp: 2990 }, // S02 L1e
  'silence-s02-l3e': { pvp: 3490, conAyudas: 2966, irpf: 524, ayudaTxt: 'con la deducción del IRPF' }, // S02 L3e
  'silence-s04-l6e': { pvp: 8900, conAyudas: 7565, irpf: 1335, ayudaTxt: 'con la deducción del IRPF' }, // S04 Nanocar L6e · 1 batería
  'silence-s04-l6e-vivo': { pvp: 10500, conAyudas: 8925, irpf: 1575, ayudaTxt: 'con la deducción del IRPF' }, // S04 Nanocar L6e Vivo · 2 baterías
  'silence-s04-l7e-plus': { pvp: 11800, conAyudas: 10030, irpf: 1770, ayudaTxt: 'con la deducción del IRPF' }, // S04 Nanocar L7e Plus · 2 baterías

  // Velca
  'velca-vortex': { pvp: 7290, conAyudas: 6196, irpf: 1094, ayudaTxt: 'con la deducción del IRPF' },                                         // Vortex
  'velca-nude-lite': { pvp: 3990, conAyudas: 3391, irpf: 599, ayudaTxt: 'con la deducción del IRPF' },                                      // Nude Lite
  'velca-nude': { pvp: 5990, conAyudas: 5091, irpf: 899, ayudaTxt: 'con la deducción del IRPF' },                                           // Nude
  'velca-calima-s': { pvp: 3690, conAyudas: 3136, irpf: 554, ayudaTxt: 'con la deducción del IRPF' },                                       // Calima S
  'velca-tramontana-s': { pvp: 3790, conAyudas: 3221, irpf: 569, ayudaTxt: 'con la deducción del IRPF' },                                   // Tramontana S MY26
  'velca-one': { pvp: 6290, conAyudas: 5346, irpf: 944, ayudaTxt: 'con la deducción del IRPF' },                                            // One
  'velca-one-lite': { pvp: 5390, conAyudas: 4581, irpf: 809, ayudaTxt: 'con la deducción del IRPF' },                                       // One Lite
  'velca-eon': { pvp: 7490, conAyudas: 6366, irpf: 1124, ayudaTxt: 'con la deducción del IRPF' },                                            // Eon
  'velca-boraplus': { pvp: 1990 },                                       // Bora+
  'velca-calima-50': { pvp: 2790 },                                      // Calima 50

  // Next
  'next-mojito': { pvp: 3499, conAyudas: 2974, irpf: 525, ayudaTxt: 'con la deducción del IRPF' },                                          // Mojito
  'next-nx-plus': { pvp: 3499, conAyudas: 2974, irpf: 525, ayudaTxt: 'con la deducción del IRPF' },                                         // NX Plus
  'next-nx2': { pvp: 6499, conAyudas: 5524, irpf: 975, ayudaTxt: 'con la deducción del IRPF' },                                             // NX2
  'next-nx1': { pvp: 1899 },                                             // NX1
  'next-nx-plus-ls': { pvp: 2199 },                                      // NX Plus LS

  // NIU
  'niu-rqi-sport': { pvp: 3999, conAyudas: 3399, irpf: 600, ayudaTxt: 'con la deducción del IRPF' },                                        // RQi Sport
  'niu-nqi-gts': { pvp: 2699, conAyudas: 2294, irpf: 405, ayudaTxt: 'con la deducción del IRPF' },                                          // NQi GTS
  'niu-nqix-300': { pvp: 3599, conAyudas: 3059, irpf: 540, ayudaTxt: 'con la deducción del IRPF' },                                         // NQiX 300
  'niu-nqix-500': { pvp: 4599, conAyudas: 3909, irpf: 690, ayudaTxt: 'con la deducción del IRPF' },                                         // NQiX 500
  'niu-nqi-sport': { pvp: 1999 },                                        // NQi Sport
  'niu-nqix-150': { pvp: 2799 },                                         // NQiX 150
  'niu-fqix-150': { pvp: 2499 },                                         // FQiX 150
  'niu-xqi3-street': { pvp: 3499 }, // XQi3 Street (web oficial de NIU España, «desde 3.499 €», 13-nov)

  // Zero
  'zero-s-11-kw': { pvp: 17280 },                                        // S 11 kW
  'zero-ds-11-kw': { pvp: 17960 },                                       // DS 11 kW
  'zero-xe': { pvp: 6715, conAyudas: 5708, irpf: 1007, ayudaTxt: 'con la deducción del IRPF' },                                              // XE
  'zero-ls1': { pvp: 5275, conAyudas: 4484, irpf: 791, ayudaTxt: 'con la deducción del IRPF' },                                             // LS1
  'zero-xb': { pvp: 4680 },                                              // XB

  // Ultraviolette
  'ultraviolette-f77-mach-2-recon': { pvp: 9990, conAyudas: 8491, irpf: 1499, ayudaTxt: 'con la deducción del IRPF' },                       // F77 Mach 2 Recon
  'ultraviolette-f77-superstreet-recon': { pvp: 10390, conAyudas: 8831, irpf: 1559, ayudaTxt: 'con la deducción del IRPF' },                 // F77 SuperStreet Recon

  // Vmoto
  'vmoto-tc-max': { pvp: 3950, conAyudas: 3357, irpf: 593, ayudaTxt: 'con la deducción del IRPF' },                                         // TC Max
  'vmoto-stash': { pvp: 7200, conAyudas: 6120, irpf: 1080, ayudaTxt: 'con la deducción del IRPF' },                                          // Stash
  'vmoto-cpx': { pvp: 4095, conAyudas: 3481, irpf: 614, ayudaTxt: 'con la deducción del IRPF' },                                            // CPX
  'vmoto-cpx-explorer': { pvp: 5475, conAyudas: 4654, irpf: 821, ayudaTxt: 'con la deducción del IRPF' },                                   // CPX Explorer
  'vmoto-tc': { pvp: 2995 },                                             // TC
  'vmoto-tsx': { pvp: 2995 },                                            // TSX
  'vmoto-cu': { pvp: 1795 },                                             // CU
  'vmoto-citi': { pvp: 2995 },                                           // CITI
  // --- gama completa (13-nov-2026, webs oficiales) ---
  'zero-srf': { pvp: 21090 }, // gama completa 13-nov (https://www.zeromotorcycles.com/es-es/model/zero-srf)
  'zero-srf-edicion-20-aniversario': { pvp: 23090 }, // gama completa 13-nov (https://www.zeromotorcycles.com/es-es/model/zero-srf)
  'zero-dsrx': { pvp: 21600 }, // gama completa 13-nov (https://www.zeromotorcycles.com/es-es/model/zero-dsrx)
  'zero-dsrx-black-forest': { pvp: 24650 }, // gama completa 13-nov (https://www.zeromotorcycles.com/es-es/model/zero-dsrx)
  'zero-ls3': { pvp: 6925, conAyudas: 5886, irpf: 1039, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://www.zeromotorcycles.com/es-es/model/zero-ls3)
  'niu-fqix-300': { pvp: 2999, conAyudas: 2549, irpf: 450, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://global.niu.com/es/product/FQiX-300)
  'niu-fqix-500-2-baterias': { pvp: 4699, conAyudas: 3994, irpf: 705, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://global.niu.com/es/product/FQiX-500)
  'niu-fqix-500-3-baterias': { pvp: 5548, conAyudas: 4716, irpf: 832, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://global.niu.com/es/product/FQiX-500)
  'niu-fqix-razer-city-scout': { pvp: 2599 }, // gama completa 13-nov (https://global.niu.com/es/product/FQiX-Razer)
  'niu-fqix-razer-road-warrior': { pvp: 3099, conAyudas: 2634, irpf: 465, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://global.niu.com/es/product/FQiX-Razer)
  'vmoto-citi-2-baterias': { pvp: 3865 }, // gama completa 13-nov (https://vmoto.com/es/models/citi-2)
  // --- gama completa (13-nov-2026, webs oficiales) ---
  'silence-s04-customized': { pvp: 8900, conAyudas: 7565, irpf: 1335, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://www.silence.eco/es/s04-customized)
  'velca-nude-lite-2-baterias': { pvp: 4990, conAyudas: 4241, irpf: 749, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://www.velcamotor.com/velca-nude)
  'next-mojito-powerpack': { pvp: 4399, conAyudas: 3739, irpf: 660, ayudaTxt: 'con la deducción del IRPF' }, // gama completa 13-nov (https://wearenextmotors.com/products/mojito)
  'next-nx1-powerpack': { pvp: 2499 }, // gama completa 13-nov (https://wearenextmotors.com/products/nx1)
  'next-nx-plus-ls-2-baterias': { pvp: 2999 }, // gama completa 13-nov (https://wearenextmotors.com/products/nxplusls)

  // Nerva (17-nov-2026, PVP de la marca)
  'nerva-exe-ii': { pvp: 7290, conAyudas: 6196, irpf: 1094, ayudaTxt: 'con la deducción del IRPF' },
  'nerva-exe': { pvp: 5990, conAyudas: 5091, irpf: 899, ayudaTxt: 'con la deducción del IRPF' },
  'nerva-lift': { pvp: 4690, conAyudas: 3986, irpf: 704, ayudaTxt: 'con la deducción del IRPF' },
  'nerva-cargo': { pvp: 5590, conAyudas: 4751, irpf: 839, ayudaTxt: 'con la deducción del IRPF' },
  'nerva-spark-l3e': { pvp: 2595, conAyudas: 2206, irpf: 389, ayudaTxt: 'con la deducción del IRPF' }, // Spark L3e (26-nov-2026, PVP de la marca)
  'nerva-spark-l1e': { pvp: 2095 }, // Spark L1e (26-nov-2026, PVP de la marca)
};
