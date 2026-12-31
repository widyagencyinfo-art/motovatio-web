// Motovatio — CALCULADORA DE AHORRO (31-dic-2026, la pidió Jorge). Sale en la portada, en /ahorro-moto-electrica
// y en la ficha de cada moto. Se pinta donde haya un <div data-ahorro="id-de-la-moto">; en las fichas se pone sola.
// Para actualizar precios solo hay que tocar DATOS. Cada cifra lleva su fuente: si se cambia una, cambiar la otra.
(function () {
  'use strict';
  var DATOS = {
    fecha: '31 de diciembre de 2026',
    gasolina: 1.47,   // €/l · gasolina 95, media de las 25 gasolineras de Dos Hermanas, Ministerio, 31-dic-2026 (1,466; provincia 1,455; España 1,428)
    luz: 0.20,        // €/kWh · PVPC con impuestos, media de los 12 meses de 2026 (0,198); diciembre solo: 0,27
    revElectrica: 48.4, // € al año · la revisión de nuestro taller, IVA incluido (taller.html)
    // con qué se compara: l = litros a los 100 km · rev = revisión al año en €
    rivales: {
      ciclo: { n: 'Ciclomotor de 50', con: 'un ciclomotor de 50', l: 2.6, rev: 150 },
      s125:  { n: 'Scooter de 125', con: 'un scooter de 125', l: 3.1, rev: 150 },
      grande:{ n: 'Moto grande', con: 'una moto grande', l: 5, rev: 150 },
      coche: { n: 'Coche de gasolina', con: 'un coche de gasolina', l: 7.9, rev: 0 }
    }
  };
  // Cómo se conduce: lo que queda de la autonomía de catálogo (los mismos porcentajes que en /autonomia-moto-electrica).
  // Comprobación: Silence S01, 133 km de catálogo × 0,85 = 113 km; la OCU midió 115 km.
  var MODOS = [['eco', 'Tranquilo', 0.85], ['normal', 'Normal', 0.75], ['sport', 'A tope', 0.60]];
  // Nerva sí da la autonomía de cada modo (nerva.eco, 31-dic-2026): se usa la suya.
  var KM_MODO = {
    'nerva-exe-ii': [180, 140, 90], 'nerva-exe': [150, 115, 75], 'nerva-lift': [130, 90, 70],
    'nerva-cargo': [140, 105, 70], 'nerva-spark-l3e': [100, 75, 60]
  };
  // Batería total con la que la marca da la autonomía, cuando data.js solo trae la de una batería
  // (o cuando hay dos cifras: se usa la mayor, que es la que más gasta).
  var KWH = {
    'velca-calima-50': 3.74, 'next-nx-plus': 7.2, 'next-nx-plus-ls': 3.6, 'niu-fqix-razer-city-scout': 4, 'zero-ls3': 6.6
  };

  var M = window.MOTOVATIO, lista = [];
  if (!M || !window.MARCAS) return;
  function kwh(m) {
    if (KWH[m.id]) return KWH[m.id];
    var t = String(m.bat || '').replace(/,/g, '.'), d = t.match(/^(\d+) × ([\d.]+) kWh/), u = t.match(/^([\d.]+) kWh/);
    return d ? d[1] * d[2] : u ? +u[1] : 0;
  }
  window.MARCAS.forEach(function (x) {
    x.modelos.forEach(function (m) {
      var k = kwh(m);
      // sin batería o sin autonomía de la marca no hay cuenta honrada que hacer
      if (!k || !m.auto) return;
      lista.push({
        id: m.id, art: m.tipo === 'nano' ? 'el ' : 'la ', marca: x.nombre, n: m.n + (m.version ? ' ' + m.version : ''), kwh: k,
        km: MODOS.map(function (o, i) { return KM_MODO[m.id] ? KM_MODO[m.id][i] : m.auto * o[2]; }),
        rival: m.tipo === 'nano' ? 'coche' : m.lic === 'AM' ? 'ciclo' : m.lic === 'A' ? 'grande' : 's125'
      });
    });
  });
  function busca(id) { return lista.filter(function (m) { return m.id === id; })[0]; }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function miles(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'); }
  function eur(n) { return miles(n) + ' €'; }
  function dec(n, d) { return n.toFixed(d).replace('.', ','); }
  function signo(n) { return (n < 0 ? '−' : '') + eur(Math.abs(n)); }
  // 1,47 · 0,2 · 48,4: como se escribe en un campo
  function campo(n) { return String(n).replace('.', ','); }

  // La cuenta entera, sin tapar los números negativos. Se redondea cada línea a euros para que lo que se ve sume.
  function cuenta(e) {
    var kmAno = e.km * e.dias * 52, m = busca(e.moto);
    var kwh100 = m.kwh / m.km[e.modo] * 100;
    var gas = Math.round(kmAno * e.litros / 100 * e.gasolina), luz = Math.round(kmAno * kwh100 / 100 * e.luz);
    var taller = Math.round(e.revGas - e.revEle);
    return { kmAno: kmAno, kwh100: kwh100, gas: gas, luz: luz, energia: gas - luz, taller: taller, total: gas - luz + taller };
  }
  window.AHORRO = { datos: DATOS, lista: lista, cuenta: cuenta };

  var turno = 0;
  function monta(caja) {
    var fija = caja.hasAttribute('data-fija'), m0 = busca(caja.getAttribute('data-ahorro')) || busca('silence-s02-l3e');
    var u = 'ah' + (++turno) + '-', r0 = DATOS.rivales[m0.rival];
    var e = { moto: m0.id, modo: 1, km: 25, dias: 5, rival: m0.rival, litros: r0.l, revGas: r0.rev, gasolina: DATOS.gasolina, luz: DATOS.luz, revEle: DATOS.revElectrica };
    var marcas = lista.map(function (m) { return m.marca; }).filter(function (n, k, a) { return a.indexOf(n) === k; });
    var AJUSTES = [
      ['gasolina', 'Gasolina (€/litro)'], ['litros', 'Consumo (l/100 km)'], ['luz', 'Luz (€/kWh)'],
      ['revGas', 'Taller al año, gasolina (€)'], ['revEle', 'Taller al año, eléctrica (€)']
    ];
    caja.classList.add('calc', 'aho');
    caja.innerHTML =
      '<div class="calc__in">' +
        '<p class="eyebrow">Haz la cuenta</p>' +
        '<h3>¿Cuánto te ahorras' + (fija ? ' con ' + m0.art + esc(m0.marca + ' ' + m0.n) : '') + '?</h3>' +
        '<div class="aho__sel">' +
          (fija ? '' : '<label for="' + u + 'moto">Moto eléctrica<select id="' + u + 'moto">' + marcas.map(function (n) {
            return '<optgroup label="' + esc(n) + '">' + lista.filter(function (m) { return m.marca === n; }).map(function (m) {
              return '<option value="' + m.id + '"' + (m.id === e.moto ? ' selected' : '') + '>' + esc(n + ' ' + m.n) + '</option>';
            }).join('') + '</optgroup>';
          }).join('') + '</select></label>') +
          '<label for="' + u + 'rival">Lo que usas ahora<select id="' + u + 'rival">' + Object.keys(DATOS.rivales).map(function (k) {
            return '<option value="' + k + '">' + DATOS.rivales[k].n + '</option>';
          }).join('') + '</select></label>' +
        '</div>' +
        '<fieldset class="aho__modos"><legend>Cómo conduces</legend>' + MODOS.map(function (o, i) {
          return '<label><input type="radio" name="' + u + 'modo" value="' + i + '"' + (i === e.modo ? ' checked' : '') + '><span><b>' + o[1] + '</b><i data-km="' + i + '"></i><small data-kwh="' + i + '"></small></span></label>';
        }).join('') + '</fieldset>' +
        '<label for="' + u + 'km"><span>Kilómetros al día</span><output id="' + u + 'kmV"></output></label>' +
        '<input type="range" id="' + u + 'km" min="5" max="150" step="5" value="' + e.km + '">' +
        '<label for="' + u + 'dias"><span>Días a la semana</span><output id="' + u + 'diasV"></output></label>' +
        '<input type="range" id="' + u + 'dias" min="1" max="7" step="1" value="' + e.dias + '">' +
        '<details class="aho__aj"><summary>Poner mis precios</summary><div>' + AJUSTES.map(function (a) {
          return '<label for="' + u + a[0] + '">' + a[1] + '<input id="' + u + a[0] + '" type="text" inputmode="decimal" autocomplete="off"></label>';
        }).join('') + '</div></details>' +
      '</div>' +
      '<div class="calc__out">' +
        '<p class="calc__big" aria-live="polite"><small data-v="tit"></small><b data-v="total"></b><span data-v="kmAno"></span></p>' +
        '<ul>' +
          '<li><span>Gasolina al año</span><b data-v="gas"></b></li>' +
          '<li><span>Luz al año</span><b data-v="luz"></b></li>' +
          '<li class="calc__es"><span>Ahorro en energía</span><b data-v="energia"></b></li>' +
          '<li class="calc__es"><span data-v="tallerT"></span><b data-v="taller"></b></li>' +
        '</ul>' +
        '<a class="btn btn--green" data-v="wa" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a>' +
      '</div>' +
      '<details class="aho__fu"><summary>De dónde salen los números</summary><ul>' +
        '<li><b>Lo que gasta la eléctrica:</b> batería entre autonomía. <span data-v="fuMoto"></span></li>' +
        '<li><b>Lo que gasta la gasolina:</b> 3,1 l/100 km un scooter de 125, el dato de la Honda PCX 125 en la <a href="https://www.ocu.org/coches/coches/consejos/moto-electrica-o-gasolina" target="_blank" rel="noopener">comparativa de la OCU</a>; 7,9 l un coche, <a href="https://www.ocu.org/coches/coches/noticias/consumos-reales-mayores-homologados" target="_blank" rel="noopener">media real según la OCU</a>. El ciclomotor (2,6 l) y la moto grande (5 l) son orientativos: pon lo que gasta la tuya.</li>' +
        '<li><b>Gasolina:</b> 1,47 €/l de la 95, la media de las 25 gasolineras de Dos Hermanas el 31 de diciembre de 2026, según el <a href="https://geoportalgasolineras.es/" target="_blank" rel="noopener">Ministerio</a>.</li>' +
        '<li><b>Luz:</b> 0,20 €/kWh, la media de 2026 de la <a href="https://precioluzreal.es/es/precio-luz-por-meses/" target="_blank" rel="noopener">tarifa regulada con impuestos</a>. En diciembre ha estado más cara, a 0,27. Mira tu factura y pon el tuyo.</li>' +
        '<li><b>Taller:</b> una revisión al año. La eléctrica, 48,40 €, lo que cobramos <a href="taller">en nuestro taller</a>. La de gasolina, 150 € con aceite y filtros, <a href="https://soymotero.net/pruebas/comparativa-scooter-electrico-vs-scooter-125/" target="_blank" rel="noopener">según Soymotero</a>. Con el coche no contamos ahorro de taller, porque lo normal es que lo sigas teniendo.</li>' +
        '<li><b>Lo que no contamos:</b> el precio de la moto, el seguro, los impuestos, las ruedas ni lo poco que se pierde en el cargador.</li>' +
      '</ul></details>' +
      '<p class="calc__nota">Cálculo orientativo. Precios a ' + DATOS.fecha + '; puedes cambiarlos por los tuyos.</p>';

    var g = function (i) { return document.getElementById(u + i); };
    var v = function (n) { return caja.querySelector('[data-v="' + n + '"]'); };
    // los precios por litro y por kWh, siempre con dos decimales (0,20)
    function valor(k) { return (k === 'gasolina' || k === 'luz') && Math.round(e[k] * 100) / 100 === e[k] ? dec(e[k], 2) : campo(e[k]); }
    function rellena() { AJUSTES.forEach(function (a) { g(a[0]).value = valor(a[0]); }); }
    function pinta() {
      var m = busca(e.moto), c = cuenta(e), nombre = m.marca + ' ' + m.n, la = m.art + nombre, gana = c.total >= 0;
      MODOS.forEach(function (o, i) {
        caja.querySelector('[data-km="' + i + '"]').textContent = Math.round(m.km[i]) + ' km';
        caja.querySelector('[data-kwh="' + i + '"]').textContent = dec(m.kwh / m.km[i] * 100, 1) + ' kWh/100';
      });
      g('kmV').textContent = e.km + ' km';
      g('diasV').textContent = e.dias + (e.dias === 1 ? ' día' : ' días');
      caja.classList.toggle('aho--no', !gana);
      v('tit').textContent = gana ? 'Te ahorras al año' : 'Gastas de más al año';
      v('total').textContent = eur(Math.abs(c.total));
      v('kmAno').textContent = 'Unos ' + eur(Math.abs(c.total) / 12) + ' al mes, haciendo ' + miles(c.kmAno) + ' km al año, frente a ' + DATOS.rivales[e.rival].con + '.';
      v('gas').textContent = eur(c.gas); v('luz').textContent = eur(c.luz);
      v('energia').textContent = signo(c.energia);
      v('tallerT').textContent = c.taller >= 0 ? 'Ahorro en taller' : 'Revisión de la eléctrica'; v('taller').textContent = signo(c.taller);
      v('fuMoto').textContent = la.charAt(0).toUpperCase() + la.slice(1) + ' lleva ' + campo(Math.round(m.kwh * 100) / 100) + ' kWh. ' + (KM_MODO[m.id]
        ? 'Los kilómetros de cada modo son los que da Nerva.'
        : 'A la autonomía de la marca le quitamos un 15 % si vas tranquilo, un 25 % en uso normal y un 40 % a tope.');
      v('wa').href = 'https://wa.me/' + M.whatsapp + '?text=' + encodeURIComponent(gana
        ? 'Hola, he hecho la cuenta en la web: con ' + la + ', haciendo ' + e.km + ' km al día, me ahorraría unos ' + eur(c.total) + ' al año. Quiero más información.'
        : 'Hola, quiero más información sobre ' + la + '.');
    }
    function rival(k) { var r = DATOS.rivales[k]; e.rival = k; e.litros = r.l; e.revGas = r.rev; g('rival').value = k; rellena(); }

    if (!fija) g('moto').addEventListener('change', function () { e.moto = this.value; if (busca(e.moto).rival !== e.rival) rival(busca(e.moto).rival); pinta(); });
    g('rival').addEventListener('change', function () { rival(this.value); pinta(); });
    g('km').addEventListener('input', function () { e.km = +this.value; pinta(); });
    g('dias').addEventListener('input', function () { e.dias = +this.value; pinta(); });
    caja.querySelector('.aho__modos').addEventListener('change', function (ev) { e.modo = +ev.target.value; pinta(); });
    AJUSTES.forEach(function (a) {
      g(a[0]).addEventListener('input', function () {
        var n = parseFloat(this.value.replace(',', '.'));
        if (isFinite(n) && n >= 0) { e[a[0]] = n; pinta(); }
      });
      // si lo dejan vacío o mal escrito, vuelve el último número bueno
      g(a[0]).addEventListener('blur', function () { this.value = valor(a[0]); });
    });
    rival(e.rival); pinta();
  }

  // En la ficha de cada moto: sección propia debajo de los datos y un acceso junto a «Comparar»
  var id = document.body.getAttribute('data-page') === 'moto' && document.body.getAttribute('data-id'), datos = document.getElementById('datos');
  if (id && busca(id) && datos) {
    datos.insertAdjacentHTML('afterend', '<section class="sec" id="ahorro"><div class="wrap"><div data-ahorro="' + id + '" data-fija></div></div></section>');
    var mas = datos.querySelector('.fmas');
    if (mas) mas.insertAdjacentHTML('beforeend', '<a class="link" href="' + location.pathname + '#ahorro">Calcula cuánto te ahorras</a>');
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-ahorro]'), monta);
})();
