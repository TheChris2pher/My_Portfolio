// 3D backdrop: neon synthwave grid, striped sun, floating game shapes, star dust.
// Runs on any <canvas class="scene3d">. data-accent sets the main colour, data-lite="1" draws a lighter version.
(function () {
  if (!window.THREE) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = matchMedia('(max-width: 700px)').matches;
  document.querySelectorAll('canvas.scene3d').forEach(function (cv) {
    var r;
    try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: !small, alpha: true, powerPreference: 'high-performance' }); }
    catch (e) { cv.remove(); return; }
    var lite = cv.dataset.lite === '1';
    var accent = new THREE.Color(cv.dataset.accent || '#ff5fa2');
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.3 : 1.75));
    var sc = new THREE.Scene();
    sc.fog = new THREE.Fog(0x07081a, 14, lite ? 45 : 70);
    var cam = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    cam.position.set(0, 2.4, 10);

    // neon grid floor that scrolls toward the camera
    var grid = new THREE.GridHelper(240, 120, accent, 0x3b2d8f);
    grid.material.transparent = true; grid.material.opacity = 0.75;
    grid.position.y = -2.6; sc.add(grid);

    // striped synthwave sun
    if (!lite) {
      var c = document.createElement('canvas'); c.width = c.height = 256;
      var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#ffe066'); g.addColorStop(0.55, '#ff7a59'); g.addColorStop(1, '#ff2f92');
      x.fillStyle = g; x.beginPath(); x.arc(128, 128, 128, 0, Math.PI * 2); x.fill();
      x.globalCompositeOperation = 'destination-out';
      for (var i = 0; i < 7; i++) { var y = 150 + i * 15, h = 2 + i * 1.6; x.fillRect(0, y, 256, h); }
      var sun = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, fog: false }));
      sun.position.set(small ? 0 : 9, 6, -70); sc.add(sun);
    }

    // lights
    sc.add(new THREE.AmbientLight(0x6060a0, 0.9));
    var l1 = new THREE.PointLight(accent.getHex(), 2.2, 40); l1.position.set(-6, 5, 6); sc.add(l1);
    var l2 = new THREE.PointLight(0x57e7de, 1.8, 40); l2.position.set(7, 3, 4); sc.add(l2);

    // floating shapes: a die (box), a gem, a ring, a pyramid, a knot, a quiz "?" cube
    var defs = [
      [new THREE.IcosahedronGeometry(1.1, 0), 0x57e7de, -5.2, 1.6, -1],
      [new THREE.TorusGeometry(0.9, 0.28, 18, 48), 0xff5fa2, 5.4, 2.2, -2],
      [new THREE.OctahedronGeometry(0.9, 0), 0xffcc4d, -2.6, 3.6, -5],
      [new THREE.BoxGeometry(1.2, 1.2, 1.2), 0x8b7bff, 3.0, 0.2, 0.5],
      [new THREE.ConeGeometry(0.8, 1.4, 4), 0xff7a59, -7.5, -0.4, -4],
      [new THREE.TorusKnotGeometry(0.6, 0.2, 90, 12), 0x57e7de, 8.2, 4.2, -7]
    ];
    if (lite) defs = defs.slice(0, 4);
    if (small) defs.forEach(function (d) { d[2] *= 0.55; d[3] += 1.2; });
    var shapes = defs.map(function (d, i) {
      var m = new THREE.Mesh(d[0], new THREE.MeshStandardMaterial({ color: d[1], metalness: 0.35, roughness: 0.25, flatShading: true, emissive: d[1], emissiveIntensity: 0.18 }));
      var e = new THREE.LineSegments(new THREE.EdgesGeometry(d[0]), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
      m.add(e); m.position.set(d[2], d[3], d[4]);
      m.userData = { y: d[3], s: 0.4 + i * 0.13, p: i * 1.7 };
      sc.add(m); return m;
    });

    // star dust
    var n = lite ? 350 : (small ? 500 : 1100), pos = new Float32Array(n * 3);
    for (var k = 0; k < n; k++) { pos[k * 3] = (Math.random() - 0.5) * 90; pos[k * 3 + 1] = Math.random() * 30 - 2; pos[k * 3 + 2] = -Math.random() * 80 + 8; }
    var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xcfd6ff, size: small ? 0.09 : 0.07, transparent: true, opacity: 0.85 }));
    sc.add(stars);

    var mx = 0, my = 0;
    window.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

    function size() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    size(); window.addEventListener('resize', size);

    var visible = true, last = performance.now(), t = 0;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv);
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!reduce) t += dt;
      grid.position.z = (t * 3.2) % 2;
      shapes.forEach(function (m) {
        var u = m.userData;
        m.rotation.x += dt * u.s * (reduce ? 0 : 0.8); m.rotation.y += dt * u.s * (reduce ? 0 : 1.1);
        m.position.y = u.y + Math.sin(t * 1.1 + u.p) * 0.35;
      });
      stars.rotation.y = t * 0.01;
      var sy = Math.min(1, window.scrollY / Math.max(1, cv.clientHeight));
      cam.position.x += (mx * 2.2 - cam.position.x) * 0.05;
      cam.position.y += (2.4 - my * 1.4 + sy * 1.5 - cam.position.y) * 0.05;
      cam.lookAt(0, 1.2, -6);
      r.render(sc, cam);
    }
    requestAnimationFrame(frame);
    cv.classList.add('on');
  });
})();
