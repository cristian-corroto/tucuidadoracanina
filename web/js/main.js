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


  /* Galería en grande: clic o toque en una foto; flechas, teclado, deslizar y miniaturas */
  (function () {
    var lb = d.getElementById('lb'), track = d.getElementById('gtrack');
    if (!lb || !track || !lb.showModal) return;
    var figs = Array.prototype.slice.call(track.querySelectorAll('figure'));
    var img = d.getElementById('lbImg'), count = d.getElementById('lbCount'),
        thumbs = d.getElementById('lbThumbs'), stage = d.getElementById('lbStage'), cur = 0, busy = false;
    var items = figs.map(function (f, i) {
      var im = f.querySelector('img');
      f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ver en grande: ' + im.alt);
      f.addEventListener('click', function () { open(i); });
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
      var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Foto ' + (i + 1));
      b.innerHTML = '<img src="' + im.getAttribute('src') + '" alt="" loading="lazy">';
      b.addEventListener('click', function () { show(i, i > cur ? 1 : -1); });
      thumbs.appendChild(b);
      return { src: im.getAttribute('src'), alt: im.alt };
    });
    var tb = thumbs.children;
    function paint(i) {
      cur = i; img.src = items[i].src; img.alt = items[i].alt;
      count.textContent = (i + 1) + ' / ' + items.length;
      Array.prototype.forEach.call(tb, function (b, k) { b.setAttribute('aria-current', k === i); });
      tb[i].scrollIntoView({ block: 'nearest', inline: 'center' });
      var n = new Image(); n.src = items[(i + 1) % items.length].src;
    }
    function show(i, dir) {
      i = (i + items.length) % items.length;
      if (i === cur || busy) return;
      busy = true;
      img.className = dir > 0 ? 'out-l' : 'out-r';
      setTimeout(function () {
        paint(i);
        img.style.transition = 'none'; img.className = dir > 0 ? 'out-r' : 'out-l';
        var go = function () { img.offsetWidth; img.style.transition = ''; img.className = ''; busy = false; };
        if (img.complete) go(); else { img.onload = go; img.onerror = go; }
      }, 220);
    }
    function open(i) {
      paint(i); img.className = 'zoom';
      lb.classList.remove('closing'); lb.showModal(); lb.tabIndex = -1; lb.focus({ preventScroll: true });
      d.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(function () { requestAnimationFrame(function () { img.className = ''; }); });
    }
    function close() {
      if (!lb.open || lb.classList.contains('closing')) return;
      lb.classList.add('closing');
      setTimeout(function () { lb.close(); lb.classList.remove('closing'); }, 240);
    }
    lb.addEventListener('close', function () { d.documentElement.style.overflow = ''; figs[cur].focus({ preventScroll: true }); });
    lb.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    d.getElementById('lbClose').addEventListener('click', close);
    d.getElementById('lbPrev').addEventListener('click', function () { show(cur - 1, -1); });
    d.getElementById('lbNext').addEventListener('click', function () { show(cur + 1, 1); });
    // Rueda del ratón o del panel táctil: pasa de foto
    var wheelLock = 0;
    lb.addEventListener('wheel', function (e) {
      e.preventDefault();
      var dlt = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dlt) < 12 || Date.now() < wheelLock) return;
      wheelLock = Date.now() + 520;
      show(cur + (dlt > 0 ? 1 : -1), dlt > 0 ? 1 : -1);
    }, { passive: false });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(cur + 1, 1);
      else if (e.key === 'ArrowLeft') show(cur - 1, -1);
    });
    // Clic fuera de la foto: cerrar
    stage.addEventListener('click', function (e) { if (e.target === stage || e.target.classList.contains('lb-fig')) close(); });
    // Deslizar con el dedo
    var x0 = null, y0 = 0;
    stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    }, { passive: true });
  })();

  /* Galería en la página: carrusel con márgenes, flechas y huellas */
  (function () {
    var reel = d.querySelector('.reel'), track = d.getElementById('gtrack'), dots = d.getElementById('gdots');
    if (!reel || !track || !dots) return;
    var figs = track.querySelectorAll('figure'), pb = d.getElementById('gprev'), nb = d.getElementById('gnext');
    function step() { return figs.length > 1 ? figs[1].offsetLeft - figs[0].offsetLeft : reel.clientWidth; }
    function perView() { return Math.max(1, Math.round((reel.clientWidth + 1) / step())); }
    function stops() { return Math.max(1, figs.length - perView() + 1); }
    function idx() { return Math.round(reel.scrollLeft / step()); }
    function go(i) { reel.scrollTo({ left: Math.max(0, Math.min(i, stops() - 1)) * step(), behavior: 'smooth' }); }
    function build() {
      dots.innerHTML = '';
      for (var k = 0; k < stops(); k++) (function (k) {
        var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir a la foto ' + (k + 1));
        b.innerHTML = '<svg><use href="#paw"/></svg>';
        b.addEventListener('click', function () { go(k); });
        dots.appendChild(b);
      })(k);
      sync();
    }
    function sync() {
      var i = idx(), n = stops();
      Array.prototype.forEach.call(dots.children, function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      pb.disabled = i <= 0; nb.disabled = i >= n - 1;
    }
    pb.addEventListener('click', function () { go(idx() - 1); });
    nb.addEventListener('click', function () { go(idx() + 1); });
    reel.addEventListener('scroll', function () { requestAnimationFrame(sync); }, { passive: true });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
    build();
    // Avance automático: cada 3 s pasa una foto (al final vuelve al principio). Se para mientras la
    // persona la toca, pasa el ratón o tiene la vista ampliada abierta, y solo corre si se ve en pantalla.
    var seen = false, idleUntil = 0, lbox = d.getElementById('lb');
    function hold() { idleUntil = Date.now() + 6000; }
    ['pointerdown', 'touchstart', 'wheel', 'focusin'].forEach(function (ev) { reel.addEventListener(ev, hold, { passive: true }); });
    [pb, nb, dots].forEach(function (el) { el.addEventListener('click', hold); });
    reel.addEventListener('mouseenter', function () { idleUntil = Infinity; });
    reel.addEventListener('mouseleave', function () { idleUntil = Date.now() + 1500; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: 0.5 }).observe(reel);
    setInterval(function () {
      if (!seen || d.hidden || Date.now() < idleUntil || (lbox && lbox.open)) return;
      var i = idx(); go(i >= stops() - 1 ? 0 : i + 1);
    }, 3000);
  })();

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
