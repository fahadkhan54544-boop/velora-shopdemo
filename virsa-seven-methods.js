/* Virsa-e-Saleem — 5 Three.js Hero · 6 ScrollTrigger · 7 Micro-interactions
   Loaded after gsap.min.js + ScrollTrigger.min.js. Everything here is an
   enhancement: if any part fails, the shop keeps working exactly as before. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 7 · Micro-interactions ---------- */
  document.addEventListener('click', function (e) {
    var heart = e.target.closest && e.target.closest('.vs-heart');
    if (heart) {
      heart.classList.remove('vs-pop');
      void heart.offsetWidth; /* restart the pop */
      heart.classList.add('vs-pop');
    }
    var add = e.target.closest && e.target.closest('.vs-add');
    if (add && !add.classList.contains('vs-added')) {
      var label = add.textContent;
      add.classList.add('vs-added');
      add.textContent = 'Added to Bag ✓';
      setTimeout(function () {
        add.classList.remove('vs-added');
        if (add.textContent === 'Added to Bag ✓') add.textContent = label;
      }, 1400);
    }
  }, true);

  /* Menu shows category names only — strip any price text inside it */
  (function stripMenuPrices() {
    var menu = document.getElementById('menu');
    if (!menu) return;
    var walk = function () {
      var tw = document.createTreeWalker(menu, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = tw.nextNode())) {
        if (/PKR/.test(node.nodeValue)) {
          node.nodeValue = node.nodeValue.replace(/\s*[—-]\s*PKR[\d,\s]*(PER METRE)?/gi, '');
        }
      }
    };
    walk();
    new MutationObserver(walk).observe(menu, { childList: true, subtree: true, characterData: true });
  })();

  /* ---------- 6 · ScrollTrigger reveals + gentle parallax ---------- */
  function initScroll() {
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    /* Hero photo drifts a touch slower than the page (simple, no big zoom) */
    var heroImg = document.querySelector('#virsaHero img');
    if (heroImg) {
      gsap.fromTo(heroImg, { yPercent: -4 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: '#virsaHero', start: 'top top', end: 'bottom top', scrub: true }
      });
    }

    /* Rail (#hangerShowcase) is deliberately NOT a reveal target: it is
       the main feature and must never sit at opacity 0 waiting for a
       scroll trigger. Reveal only what is visible on the home view; hidden section views
       are left untouched so opening them never shows a blank panel. */
    var targets = [];
    document.querySelectorAll('#vs-section-cards .vs-section-card, #vs-footer')
      .forEach(function (el) { if (el.offsetParent !== null) targets.push(el); });
    targets.forEach(function (el) {
      el.classList.add('vs-reveal');
      gsap.from(el, {
        y: 28, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    /* Product cards reveal in small batches as they enter */
    ScrollTrigger.batch('article.card', {
      start: 'top 92%', once: true,
      onEnter: function (batch) {
        var visible = batch.filter(function (c) { return c.offsetParent !== null; });
        if (!visible.length) return;
        gsap.from(visible, {
          y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', overwrite: true
        });
      }
    });
  }

  /* ---------- 5 · Three.js hero: slow silk ribbons, no dots ---------- */
  function initThree() {
    var hero = document.getElementById('virsaHero');
    if (!hero || reduced) return;
    var start = function () {
      var load = window.THREE ? Promise.resolve(window.THREE) : new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'lib/three.min.js';
        s.onload = function () { resolve(window.THREE); };
        s.onerror = reject;
        document.head.appendChild(s);
      });
      load.then(function (THREE) {
        if (!THREE) return;
        var canvas = document.createElement('canvas');
        canvas.className = 'vs-three-hero';
        canvas.setAttribute('aria-hidden', 'true');
        hero.appendChild(canvas);

        var renderer;
        try {
          renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        } catch (err) { canvas.remove(); return; }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.5));

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(45, 2, 0.1, 100);
        camera.position.set(0, 0, 9);

        /* Three translucent silk ribbons in silver / gold / charcoal */
        var ribbons = [];
        var defs = [
          { color: 0xd8bc7a, opacity: 0.16, y: -1.85, amp: 0.34, speed: 0.55, phase: 0.0 },
          { color: 0xe8edf1, opacity: 0.12, y: -2.15, amp: 0.28, speed: 0.42, phase: 1.7 },
          { color: 0xb08d3e, opacity: 0.10, y: -1.55, amp: 0.24, speed: 0.68, phase: 3.4 }
        ];
        defs.forEach(function (d) {
          var geo = new THREE.PlaneGeometry(16, 0.5, 72, 8);
          var mat = new THREE.MeshBasicMaterial({
            color: d.color, transparent: true, opacity: d.opacity,
            side: THREE.DoubleSide, depthWrite: false
          });
          var mesh = new THREE.Mesh(geo, mat);
          mesh.position.y = d.y;
          mesh.rotation.x = -0.42;
          mesh.userData = d;
          mesh.userData.base = geo.attributes.position.array.slice();
          scene.add(mesh);
          ribbons.push(mesh);
        });

        function resize() {
          var w = hero.clientWidth, h = hero.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
        resize();
        if (window.ResizeObserver) new ResizeObserver(resize).observe(hero);
        window.addEventListener('resize', resize);

        var running = true, raf = 0, t0 = performance.now();
        function frame(now) {
          if (!running) return;
          var t = (now - t0) / 1000;
          ribbons.forEach(function (mesh) {
            var d = mesh.userData, pos = mesh.geometry.attributes.position, base = d.base;
            for (var i = 0; i < pos.count; i++) {
              var x = base[i * 3], y = base[i * 3 + 1];
              pos.array[i * 3 + 2] =
                Math.sin(x * 0.55 + t * d.speed + d.phase) * d.amp +
                Math.sin(x * 1.35 - t * d.speed * 0.7 + d.phase) * d.amp * 0.35 +
                y * Math.sin(x * 0.3 + t * d.speed * 0.5) * 0.18;
            }
            pos.needsUpdate = true;
          });
          renderer.render(scene, camera);
          raf = requestAnimationFrame(frame);
        }
        function play() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
        function pause() { running = false; cancelAnimationFrame(raf); }

        if (window.IntersectionObserver) {
          new IntersectionObserver(function (entries) {
            entries[0].isIntersecting && !document.hidden ? play() : pause();
          }, { threshold: 0.02 }).observe(hero);
        }
        document.addEventListener('visibilitychange', function () {
          document.hidden ? pause() : play();
        });

        raf = requestAnimationFrame(frame);
        requestAnimationFrame(function () { canvas.classList.add('vs-on'); });
        window.__vsThreeHero = true; /* verification marker */
      }).catch(function () { /* hero photo alone is the fallback */ });
    };
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 600);
  }

  function init() { initScroll(); initThree(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
