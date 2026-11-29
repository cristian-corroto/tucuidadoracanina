(function () {
  var d = document;
  var wide = function () { return window.innerWidth >= 810; };
  var top = d.getElementById('top');
  var burger = d.querySelector('.burger');
  var nav = d.getElementById('nav');

  d.getElementById('y').textContent = new Date().getFullYear();

  /* Título de la portada letra a letra (cada letra sube 10 px, en cascada) */
  d.querySelectorAll('.split').forEach(function (h) {
    var ci = 0, words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map(function (w) {
      return '<span class="w" aria-hidden="true">' + Array.prototype.map.call(w, function (ch) {
        return '<span class="c" style="--ci:' + (ci++) + '">' + ch + '</span>';
      }).join('') + '</span>';
    }).join(' ');
  });

  /* Entrada de la portada al cargar: perrito desde abajo con zoom 1,1 → 1 y nubes delanteras desde 1,5 */
  var go = function () { requestAnimationFrame(function () { d.documentElement.classList.add('ready'); }); };
  if (d.readyState === 'complete') go(); else window.addEventListener('load', go);
  setTimeout(go, 1200); // por si alguna imagen tarda

  /* Perrito que asoma, «¡Guau!» y huellas en los botones amarillos */
  d.querySelectorAll('.btn-y').forEach(function (b) {
    b.insertAdjacentHTML('beforeend',
      '<span class="peek" aria-hidden="true"><img src="img/pawsy/cute-dog.webp" alt="" width="240" height="408"></span>' +
      '<span class="woof" aria-hidden="true">¡Guau!</span>' +
      '<span class="paws" aria-hidden="true"><img src="img/pawsy/paw.png" alt=""><img src="img/pawsy/paw.png" alt=""></span>');
  });

  /* Menú móvil */
  var setMenu = function (open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  /* Entradas al hacer scroll */
  var els = d.querySelectorAll('[data-a], #table');
  var arch = d.getElementById('arch');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        // La galería aparece entera y en cascada, aunque algunas fotos queden fuera por los lados
        var row = e.target.closest('#gtrack');
        var list = row ? row.querySelectorAll('[data-a]') : [e.target];
        Array.prototype.forEach.call(list, function (el) { el.classList.add('in'); io.unobserve(el); });
      });
    }, { threshold: 0.1 });
    els.forEach(function (e) { io.observe(e); });
    // Las gafas caen cuando el arco llega al centro de la pantalla
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); });
    }, { rootMargin: '0px 0px -22% 0px' });
    if (arch) io2.observe(arch);
    // Pie: sube con efecto muelle cuando asoma un cuarto en pantalla
    var foot = d.querySelector('.foot');
    var io3 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io3.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -26% 0px' });
    if (foot) io3.observe(foot);
    // Cifras: cuentan de forma lineal cuando la franja entra un 25 %
    var stats = d.querySelector('.stats');
    var io4 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { countUp(); io4.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -25% 0px' });
    if (stats) io4.observe(stats);
  } else {
    els.forEach(function (e) { e.classList.add('in'); });
    if (arch) arch.classList.add('on');
    var f0 = d.querySelector('.foot'); if (f0) f0.classList.add('in');
    countUp(true);
  }

  /* Contadores */
  function countUp(instant) {
    var fmt; try { fmt = new Intl.NumberFormat('es-ES', { useGrouping: 'always' }); fmt.format(1000); } catch (e) { fmt = new Intl.NumberFormat('de-DE'); }
    d.querySelectorAll('.stats [data-to]').forEach(function (el) {
      var to = el.dataset.to === 'reviews' ? d.querySelectorAll('.q').length : +el.dataset.to;
      var from = +(el.dataset.from || 0), dur = 2600, t0 = performance.now();
      if (instant) { el.textContent = fmt.format(to); return; }
      (function tick(now) {
        var k = Math.min(1, (now - t0) / dur);
        el.textContent = fmt.format(Math.round(from + (to - from) * k));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  /* Opiniones: una a una */
  var qs = d.querySelectorAll('.q');
  if (qs.length) {
    var cur = 0, dots = d.getElementById('dots');
    var show = function (k) {
      cur = (k + qs.length) % qs.length;
      qs.forEach(function (q, j) { q.classList.toggle('on', j === cur); });
      Array.prototype.forEach.call(dots.children, function (b, j) { b.setAttribute('aria-current', j === cur ? 'true' : 'false'); });
    };
    qs.forEach(function (_, k) {
      var b = d.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Opinión ' + (k + 1));
      b.innerHTML = '<svg><use href="#paw"/></svg>';
      b.addEventListener('click', function () { show(k); });
      dots.appendChild(b);
    });
    d.getElementById('prev').addEventListener('click', function () { show(cur - 1); });
    d.getElementById('next').addEventListener('click', function () { show(cur + 1); });
    d.getElementById('stage').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
    });
    show(0);
  }

  /* Perriclientes: pegatinas que se arrastran por la mesa */
  var table = d.getElementById('table'), z = 10;
  d.querySelectorAll('.st').forEach(function (b) {
    var sx, sy, ox, oy, drag = false;
    b.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      e.preventDefault();
      drag = true;
      var tr = table.getBoundingClientRect(), br = b.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY;
      ox = br.left - tr.left; oy = br.top - tr.top;
      b.style.left = ox + 'px'; b.style.top = oy + 'px';
      b.style.zIndex = ++z;
      b.classList.add('drag');
      b.setPointerCapture(e.pointerId);
    });
    b.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var tr = table.getBoundingClientRect();
      b.style.left = Math.max(-30, Math.min(tr.width - b.offsetWidth + 30, ox + e.clientX - sx)) + 'px';
      b.style.top = Math.max(-30, Math.min(tr.height - b.offsetHeight + 30, oy + e.clientY - sy)) + 'px';
    });
    var end = function () { if (!drag) return; drag = false; b.classList.remove('drag'); };
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', end);
  });

  /* Formulario: prepara el mensaje y abre WhatsApp con el texto escrito */
  var form = d.getElementById('form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (k) { return (form.elements[k].value || '').trim(); };
    var t = 'Hola, soy ' + (v('n') || '…') + '. Os escribo por mi perro' + (v('p') ? ' (' + v('p') + ')' : '') + '.' +
      (v('s') ? ' Me interesa: ' + v('s') + '.' : '') + (v('f') ? ' Fechas: ' + v('f') + '.' : '') + (v('m') ? ' ' + v('m') : '');
    d.getElementById('fnote').textContent = 'Abriendo WhatsApp con tu mensaje…';
    window.open('https://wa.me/34683628267?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });

  /* Movimiento ligado al scroll, medido en la referencia:
     scroll suavizado, barra que se esconde al bajar, paralaje de la portada (0→50 px en 450 px),
     sección fija que encoge a 0,9 en 1200 px, iconos 0,9→1 al llegar y galería que deriva al bajar */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (true) {
    if (window.Lenis && !reduce) {
      var lenis = new Lenis({ autoRaf: true, anchors: { offset: -90 } });
      window.lenis = lenis;
    }
    var root = d.documentElement, hero = d.querySelector('.hero'), pin = d.getElementById('pin'),
        before = pin ? pin.previousElementSibling : null, gal = d.getElementById('galeria'), track = d.getElementById('gtrack');
    var pinStart = 0, galTop = 0, lastY = window.scrollY, ticking = false;
    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    var measure = function () {
      var vh0 = window.innerHeight, over = pin ? Math.max(0, pin.offsetHeight - vh0) : 0;
      if (pin) pin.style.setProperty('--pt', (-over) + 'px');
      pinStart = (before ? before.offsetTop + before.offsetHeight : 0) + over;
      galTop = gal ? gal.offsetTop : 0;
    };
    var frame = function () {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight;
      if (!nav.classList.contains('open')) {
        if (y > lastY + 2 && y > 80) top.classList.add('hide');
        else if (y < lastY - 2 || y <= 80) top.classList.remove('hide');
      }
      lastY = y;
      if (y < vh * 1.2) hero.style.setProperty('--hp', Math.min(50, y * 50 / 450).toFixed(2) + 'px');
      if (pin) {
        pin.style.setProperty('--ps', (1 - 0.1 * clamp((y - pinStart) / 1200)).toFixed(4));
        pin.style.setProperty('--pp', (0.9 + 0.1 * clamp((y - pinStart + 400) / 400)).toFixed(4));
      }
      if (track) track.style.setProperty('--gx', (-(y + vh - galTop) * 0.056).toFixed(1) + 'px');
      // Seguridad: lo que ya quedó por encima de la pantalla tras un scroll rápido se muestra
      if (y - lastSweep > 300) {
        lastSweep = y;
        Array.prototype.forEach.call(d.querySelectorAll('[data-a]:not(.in)'), function (el) {
          if (el.getBoundingClientRect().bottom < 0) el.classList.add('in');
        });
      }
    };
    var lastSweep = 0;
    var req = function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    measure();
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', function () { measure(); req(); });
    window.addEventListener('load', function () { measure(); req(); });
    frame();
  }
})();
