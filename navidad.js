/*
 * ANGUPETS — Edición Navidad (temporal)
 * ---------------------------------------------------------------
 * Esta capa es INDEPENDIENTE del sitio: no modifica style.css ni script.js.
 * - Se activa sola del 26 de noviembre de 2026 al 7 de enero de 2027
 *   (hora de Bogotá). Pasada esa fecha el sitio vuelve a verse como antes.
 * - Para quitarla del todo: borra navidad.js y navidad.css, y en cada HTML
 *   borra el bloque entre <!-- NAVIDAD-START --> y <!-- NAVIDAD-END -->.
 * - Vista previa manual:  ?navidad=1 (forzar encendido)  /  ?navidad=0 (apagado)
 */
(function () {
  var START = new Date('2026-11-26T00:00:00-05:00').getTime();
  var END = new Date('2027-01-08T00:00:00-05:00').getTime(); // fin del 7 de enero (Bogotá)

  var m = /[?&]navidad=(\d)/.exec(window.location.search);
  var now = Date.now();
  var active = m ? m[1] === '1' : (now >= START && now < END);
  if (!active) return;

  var root = document.documentElement;
  root.classList.add('navidad');

  /* Carga la hoja de estilos solo si la capa está activa */
  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/navidad\.js[^/]*$/, '') : '';
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = base + 'navidad.css';
  document.head.appendChild(link);

  /* ---------- Piezas SVG (decorativas, dibujo de línea) ---------- */

  /* Corona de pino que enmarca al perro: hojas alternadas, bayas rojas y detalles dorados */
  function wreath() {
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var greens = ['#1D4A3A', '#245A42', '#2F6B4F', '#3E7F5E'];
    var out = '<svg viewBox="0 0 400 400" aria-hidden="true">';
    var rings = [{ r: 176, n: 46, len: 34 }, { r: 160, n: 40, len: 28 }];
    rings.forEach(function (ring, ri) {
      for (var i = 0; i < ring.n; i++) {
        var th = (i / ring.n) * Math.PI * 2 + ri * 0.07;
        var x = 200 + Math.cos(th) * ring.r, y = 200 + Math.sin(th) * ring.r;
        var rot = th * 180 / Math.PI + 90 + (i % 2 ? 38 : -38) + (rnd() - 0.5) * 14;
        var col = greens[(i + ri * 2) % greens.length];
        out += '<path d="M0 0C' + (ring.len * 0.25) + ' -9 ' + (ring.len * 0.7) + ' -9 ' + ring.len + ' 0C' + (ring.len * 0.7) + ' 9 ' + (ring.len * 0.25) + ' 9 0 0z" fill="' + col + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + rot.toFixed(1) + ')"/>';
      }
    });
    /* bayas: racimos rojos y puntos dorados */
    var clusters = [[-0.9, '#F3F7FB'], [0.5, '#E8445A'], [2.2, '#F3F7FB'], [-2.3, '#C9A24B'], [1.35, '#C9A24B'], [3.1, '#C9A24B']];
    clusters.forEach(function (c) {
      var cx = 200 + Math.cos(c[0]) * 168, cy = 200 + Math.sin(c[0]) * 168;
      [[0, 0], [9, 5], [-6, 9], [4, -9]].forEach(function (o) {
        out += '<circle cx="' + (cx + o[0]).toFixed(1) + '" cy="' + (cy + o[1]).toFixed(1) + '" r="5.2" fill="' + c[1] + '"/>' +
          '<circle cx="' + (cx + o[0] - 1.6).toFixed(1) + '" cy="' + (cy + o[1] - 1.6).toFixed(1) + '" r="1.5" fill="#fff" opacity=".5"/>';
      });
    });
    return out + '</svg>';
  }

  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.7 5.6 2.4 9.3 11 11-8.600 1.700-10.300 5.400-11 11-.7-5.600-2.400-9.300-11-11C9.600 10.300 11.300 6.600 12 1z" fill="currentColor"/></svg>';

  function div(cls, html) {
    var d = document.createElement('div');
    d.className = cls;
    d.setAttribute('aria-hidden', 'true');
    if (html) d.innerHTML = html;
    return d;
  }

  /* Nieve: pocos copos pequeños y lentos (solo transform/opacity) */
  function snow(host, count) {
    var layer = div('nv-snow');
    for (var i = 0; i < count; i++) {
      var f = document.createElement('span');
      var size = 3 + Math.random() * 4;
      f.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + size.toFixed(1) + 'px;height:' + size.toFixed(1) +
        'px;--dur:' + (16 + Math.random() * 14).toFixed(1) + 's;--del:-' + (Math.random() * 28).toFixed(1) +
        's;--dx:' + (Math.random() * 50 - 25).toFixed(0) + 'px;--o:' + (0.35 + Math.random() * 0.4).toFixed(2);
      layer.appendChild(f);
    }
    host.insertBefore(layer, host.firstChild);
  }

  function buildHero(host, big) {
    var layer = div('nv-deco');
    layer.appendChild(div('nv-branch'));
    layer.appendChild(div('nv-glow'));
    var pos = big ? [['12%', 26], ['84%', 20], ['70%', 62], ['26%', 70]] : [['10%', 30], ['88%', 40]];
    pos.forEach(function (p, i) {
      var s = div('nv-spark', SPARK);
      s.style.cssText = 'left:' + p[0] + ';top:' + p[1] + '%;animation-delay:-' + (i * 1.3) + 's';
      layer.appendChild(s);
    });
    host.insertBefore(layer, host.firstChild);
    snow(host, big ? 16 : 10);
  }

  function init() {
    /* Cinta de saludo: mensaje útil, no solo decoración */
    var ribbon = document.createElement('div');
    ribbon.className = 'nv-ribbon';
    ribbon.innerHTML = '<span>Feliz Navidad de parte de Angupets. En estas fiestas seguimos atendiendo urgencias las 24 horas.</span> ' +
      '<a href="blog-chocolate-y-dulces-peligros-mascotas.html">Lee los peligros de dulces y chocolate para tu mascota</a>';
    document.body.insertBefore(ribbon, document.body.firstChild);

    var hero = document.querySelector('header.hero');
    if (hero) {
      buildHero(hero, true);
      var wrap = document.getElementById('heroDogWrap');
      if (wrap) wrap.insertBefore(div('nv-wreath', wreath()), wrap.firstChild);
    }

    var sedeHero = document.querySelector('header.sede-hero');
    if (sedeHero) buildHero(sedeHero, false);

    var about = document.querySelector('section.about');
    if (about) snow(about, 8);
    var cta = document.querySelector('section.cta-final');
    if (cta) snow(cta, 8);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
