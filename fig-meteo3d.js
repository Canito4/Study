// Animaciones 3D del curso de Meteorología.
// Cada figura se registra en window.FIGS y la página la monta con <div data-widget="nombre"></div>.
// Usa three.js r128 (UMD, cdnjs), que se carga solo la primera vez que aparece una figura 3D.
(function () {
  "use strict";
  var FIGS = window.FIGS = window.FIGS || {};
  var THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  var RM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var loading = null;

  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = THREE_URL;
      s.onload = function () { res(window.THREE); };
      s.onerror = function () { loading = null; rej(new Error("three")); };
      document.head.appendChild(s);
    });
    return loading;
  }

  (function () {
    var st = document.createElement("style");
    st.textContent =
      ".m3-v{position:relative;width:100%;border-radius:8px;overflow:hidden;margin-top:10px;background:radial-gradient(120% 90% at 50% 20%,var(--surface),var(--sunken));touch-action:pan-y}" +
      ".m3-v canvas{display:block;width:100%;height:100%;cursor:grab}.m3-v canvas:active{cursor:grabbing}" +
      ".m3-l{position:absolute;inset:0;pointer-events:none;overflow:hidden}" +
      ".m3-lb{position:absolute;left:0;top:0;font:500 .72rem/1.2 var(--mono);color:var(--ink);white-space:nowrap;text-shadow:0 0 3px var(--surface),0 0 3px var(--surface),0 0 6px var(--surface)}" +
      ".m3-lb.s{color:var(--muted);font-weight:400}.m3-l.sm .m3-lb.s{display:none!important}"+
      ".m3-lb.b{font-size:.85rem;font-weight:600}" +
      ".m3-bar{position:absolute;left:8px;right:8px;bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;pointer-events:none}" +
      ".m3-bar span{font:.7rem var(--mono);color:var(--muted)}" +
      ".m3-bar button{pointer-events:auto;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:4px 12px;font-size:.8rem;min-height:32px}" +
      ".m3-err{padding:40px 20px;text-align:center;color:var(--muted);margin:0}" +
      ".m3-seg{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 6px}" +
      ".m3-seg button{border:1px solid var(--line);background:var(--surface);color:var(--muted);border-radius:999px;padding:6px 14px;font-size:.88rem;min-height:36px}" +
      ".m3-seg button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:600}" +
      ".m3 .w-cap{margin-top:8px}";
    document.head.appendChild(st);
  })();

  /* ── Utilidades ── */
  function f(x, d) { return (d == null ? x.toFixed(1) : x.toFixed(d)).replace(".", ",").replace("-", "−"); }
  function css(el, n, dflt) { var v = getComputedStyle(el).getPropertyValue(n).trim(); return v || dflt; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function $(s, r) { return r.querySelector(s); }
  function seg(id, items, on) {
    return '<div class="m3-seg" role="group" id="' + id + '">' + items.map(function (it, i) {
      return '<button type="button" data-v="' + it[0] + '" aria-pressed="' + (i === (on || 0)) + '">' + it[1] + "</button>";
    }).join("") + "</div>";
  }
  function bindSeg(root, id, cb) {
    var g = $("#" + id, root);
    g.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cb(b.dataset.v);
    });
  }
  function range(id, a, b, step, v, left, right) {
    return '<label for="' + id + '" class="w-cap"><span>' + left + '</span><span id="' + id + '-o">' + (right || "") + '</span></label><input type="range" id="' + id + '" min="' + a + '" max="' + b + '" step="' + step + '" value="' + v + '">';
  }
  function readouts(list) {
    return '<div class="w-row">' + list.map(function (r) { return '<div><b id="' + r[0] + '">–</b>' + r[1] + "</div>"; }).join("") + "</div>";
  }

  /* ── Escenario común: renderizador, cámara orbital, etiquetas y bucle ── */
  function stage(el, o, build) {
    el.className = "w m3";
    el.innerHTML = (o.top || "") + '<div class="m3-v" style="aspect-ratio:' + (o.ratio || "16 / 10") + '"><div class="m3-l"></div>' +
      '<div class="m3-bar"><span>Arrastra para girar la vista</span><button type="button" class="m3-pp">' + (RM ? "Animar" : "Pausar") + "</button></div></div>" +
      (o.bottom || "") + (o.foot ? '<p class="w-txt" style="font-size:.88rem;color:var(--muted);min-height:0">' + o.foot + "</p>" : "");
    var view = $(".m3-v", el), lay = $(".m3-l", el), pp = $(".m3-pp", el);
    var api = { el: el, playing: !RM, ready: false };
    pp.addEventListener("click", function () { api.playing = !api.playing; pp.textContent = api.playing ? "Pausar" : "Animar"; });
    if (o.init) o.init(api);
    loadThree().then(function (T) { if (el.isConnected) start(T); }, function () {
      view.innerHTML = '<p class="m3-err">No se ha podido cargar la animación 3D. Comprueba la conexión y recarga la página.</p>';
    });

    function start(T) {
      var r;
      try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); }
      catch (e) { view.innerHTML = '<p class="m3-err">Este navegador no tiene WebGL activado, así que la animación 3D no puede mostrarse.</p>'; return; }
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      view.insertBefore(r.domElement, lay);
      var scene = new T.Scene(), cam = new T.PerspectiveCamera(o.fov || 35, 1.6, 0.05, 400);
      var orb = { th: o.th == null ? 0.7 : o.th, ph: o.ph == null ? 1.15 : o.ph, d: o.dist || 9, tg: new T.Vector3().fromArray(o.target || [0, 0, 0]) };
      scene.add(new T.AmbientLight(0xffffff, o.amb == null ? 0.6 : o.amb));
      var sun = new T.DirectionalLight(0xffffff, o.dir == null ? 0.7 : o.dir);
      sun.position.set(4, 9, 6); scene.add(sun);
      var C = {};
      [["ink", "--ink", "#141a2e"], ["muted", "--muted", "#566079"], ["line", "--line", "#d5dae6"], ["accent", "--accent", "#2c47c9"],
       ["star", "--star", "#a86a10"], ["bad", "--bad", "#b0352c"], ["ok", "--ok", "#1c7548"], ["surface", "--surface", "#ffffff"]]
        .forEach(function (c) { C[c[0]] = new T.Color(css(el, c[1], c[2])); });
      C.dark = C.surface.getHSL({}).l < 0.4;
      var labels = [], v3 = new T.Vector3();
      Object.assign(api, {
        T: T, scene: scene, cam: cam, sun: sun, C: C, orb: orb, renderer: r,
        label: function (text, pos, cls) {
          var d = document.createElement("div"); d.className = "m3-lb" + (cls ? " " + cls : ""); d.textContent = text; lay.appendChild(d);
          var L = { el: d, pos: new T.Vector3().fromArray(pos), hide: false, set: function (t) { d.textContent = t; } };
          labels.push(L); return L;
        },
        clearLabels: function (keep) { labels = labels.filter(function (L) { if (keep && keep.indexOf(L) >= 0) return true; L.el.remove(); return false; }); },
        line: function (pts, color, opts) {
          opts = opts || {};
          var g = new T.BufferGeometry().setFromPoints(pts.map(function (p) { return p.isVector3 ? p : new T.Vector3().fromArray(p); }));
          var m = opts.dashed ? new T.LineDashedMaterial({ color: color, dashSize: opts.dash || 0.08, gapSize: opts.gap || 0.06, transparent: true, opacity: opts.opacity == null ? 1 : opts.opacity })
                              : new T.LineBasicMaterial({ color: color, transparent: true, opacity: opts.opacity == null ? 1 : opts.opacity });
          var l = new T.Line(g, m); if (opts.dashed) l.computeLineDistances(); return l;
        },
        tmat: function (color, op, extra) {
          return new T.MeshLambertMaterial(Object.assign({ color: color, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }, extra || {}));
        }
      });
      var upd = build(api) || function () {};
      api.ready = true;

      var drag = null;
      r.domElement.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { r.domElement.setPointerCapture(e.pointerId); } catch (x) {} });
      r.domElement.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        orb.th += (e.clientX - drag.x) * 0.008;
        if (e.pointerType === "mouse") orb.ph = clamp(orb.ph - (e.clientY - drag.y) * 0.006, o.phMin || 0.12, o.phMax || 1.55);
        drag.x = e.clientX; drag.y = e.clientY;
      });
      ["pointerup", "pointercancel"].forEach(function (n) { r.domElement.addEventListener(n, function () { drag = null; }); });

      var W = 0, H = 0;
      var ro = new ResizeObserver(function () {
        W = view.clientWidth; H = view.clientHeight; if (!W || !H) return;
        lay.classList.toggle("sm", W < 520);
        r.setSize(W, H, false); r.domElement.style.width = "100%"; r.domElement.style.height = "100%";
        cam.aspect = W / H; cam.fov = (o.fov || 35) * (W / H < 1.2 ? 1.25 : 1); cam.updateProjectionMatrix();
      });
      ro.observe(view);
      var vis = true, io = new IntersectionObserver(function (e) { vis = e[0].isIntersecting; });
      io.observe(view);
      var last = performance.now(), t = 0;
      function frame(now) {
        if (!el.isConnected) { ro.disconnect(); io.disconnect(); r.dispose(); if (r.forceContextLoss) r.forceContextLoss(); return; }
        requestAnimationFrame(frame);
        var dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!vis || !W) return;
        if (!api.playing) dt = 0;
        t += dt;
        upd(t, dt);
        var th = orb.th + (api.thOff || 0);
        cam.position.set(orb.tg.x + orb.d * Math.sin(orb.ph) * Math.cos(th), orb.tg.y + orb.d * Math.cos(orb.ph), orb.tg.z + orb.d * Math.sin(orb.ph) * Math.sin(th));
        cam.lookAt(orb.tg);
        r.render(scene, cam);
        for (var i = 0; i < labels.length; i++) {
          var L = labels[i];
          v3.copy(L.pos).project(cam);
          if (L.hide || v3.z > 1) { L.el.style.display = "none"; continue; }
          L.el.style.display = "";
          L.el.style.transform = "translate(" + ((v3.x + 1) / 2 * W).toFixed(1) + "px," + ((1 - v3.y) / 2 * H).toFixed(1) + "px) translate(-50%,-50%)";
        }
      }
      requestAnimationFrame(frame);
    }
    return api;
  }

  /* ══════════ 1. La columna de la atmósfera (Atmósfera Estándar de EE. UU., 1976) ══════════ */
  var STD = (function () {
    var B = [[0, 288.15, -6.5], [11, 216.65, 0], [20, 216.65, 1], [32, 228.65, 2.8], [47, 270.65, 0], [51, 270.65, -2.8], [71, 214.65, -2], [84.852, 186.946, 0]];
    var GMR = 34.1632; // g0·M/R* en K/km
    B[0][3] = 101325;
    for (var i = 1; i < B.length; i++) B[i][3] = pAt(B[i - 1], B[i][0]);
    function pAt(b, h) {
      var dh = h - b[0], L = b[2];
      return L === 0 ? b[3] * Math.exp(-GMR * dh / b[1]) : b[3] * Math.pow(b[1] / (b[1] + L * dh), GMR / L);
    }
    return function (h) {
      var b = B[0];
      for (var i = 0; i < B.length; i++) if (h >= B[i][0]) b = B[i];
      var T = b[1] + b[2] * (h - b[0]), P = pAt(b, h);
      return { T: T, P: P, rho: P / (287.053 * T) };
    };
  })();
  FIGS.atm3d = function (el) {
    var S = 0.05, H0 = 7.5, cur = 0;
    var api = stage(el, {
      top: range("atm-r", 0, 85, 0.5, 0, "Sube el globo sonda", "0 km"),
      bottom: readouts([["atm-t", "temperatura"], ["atm-p", "presión"], ["atm-d", "densidad"], ["atm-m", "del aire queda por encima"]]) +
        '<p class="w-txt" id="atm-x"></p>',
      ratio: "4 / 3", target: [0.5, 2.0, 0], dist: 9.6, th: 1.25, ph: 1.32,
      foot: "Valores de la Atmósfera Estándar de EE. UU. (1976). Los puntos dentro de la columna representan moléculas: su densidad cae a la mitad cada 5,5 km aproximadamente."
    }, function (a) {
      var T = a.T, sc = a.scene;
      var lay = [[0, 11, 0x5fa3e0, "Troposfera"], [11, 47, 0x9b7fd0, "Estratosfera"], [47, 85, 0x5566b0, "Mesosfera"]];
      lay.forEach(function (L) {
        var h = (L[1] - L[0]) * S, m = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, h, 48, 1, true), a.tmat(L[2], a.C.dark ? 0.16 : 0.2));
        m.position.y = L[0] * S + h / 2; sc.add(m);
        var ring = new T.Mesh(new T.RingGeometry(0.75, 0.78, 64), new T.MeshBasicMaterial({ color: a.C.muted, side: T.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.y = L[1] * S; sc.add(ring);
        a.label(L[3], [-0.95, (L[0] + L[1]) / 2 * S, 0.5], "b");
      });
      a.label("Tropopausa 11 km", [-1.05, 11 * S + 0.08, 0.6], "s");
      a.label("Estratopausa ~50 km", [-1.05, 49 * S, 0.6], "s");
      a.label("Mesopausa ~86 km", [-1.05, 85 * S + 0.08, 0.6], "s");
      // capa de ozono
      var oz = new T.Mesh(new T.CylinderGeometry(0.8, 0.8, 20 * S, 48, 1, true), a.tmat(0xe0a030, 0.22));
      oz.position.y = 25 * S; sc.add(oz);
      a.label("Ozono (máx. ~25 km)", [0.95, 31 * S, -0.9], "s");
      // moléculas
      var N = 2600, pos = new Float32Array(N * 3);
      for (var i = 0; i < N; i++) {
        var z = -H0 * Math.log(1 - Math.random() * (1 - Math.exp(-85 / H0))), rr = 0.72 * Math.sqrt(Math.random()), ang = Math.random() * 6.283;
        pos[3 * i] = rr * Math.cos(ang); pos[3 * i + 1] = z * S; pos[3 * i + 2] = rr * Math.sin(ang);
      }
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3));
      var mol = new T.Points(g, new T.PointsMaterial({ color: a.C.ink, size: 0.028, transparent: true, opacity: 0.55 }));
      sc.add(mol);
      // suelo, Everest y cumulonimbo
      var gr = new T.Mesh(new T.CircleGeometry(3.2, 64), a.tmat(a.C.muted, 0.18));
      gr.rotation.x = -Math.PI / 2; sc.add(gr);
      var ev = new T.Mesh(new T.ConeGeometry(0.42, 8.85 * S * 1, 5), new T.MeshLambertMaterial({ color: 0x8b8574, flatShading: true }));
      ev.position.set(-1.5, 8.85 * S / 2, 1.3); sc.add(ev);
      a.label("Everest 8,8 km", [-1.5, -0.14, 1.3], "s");
      var cb = new T.Group(), cm = new T.MeshLambertMaterial({ color: 0xf4f6fa });
      for (var k = 0; k < 14; k++) { var s = new T.Mesh(new T.SphereGeometry(0.16 + 0.05 * Math.random(), 14, 10), cm); s.position.set((Math.random() - 0.5) * 0.25, (1.2 + k * 0.7) * S, (Math.random() - 0.5) * 0.25); cb.add(s); }
      var anv = new T.Mesh(new T.CylinderGeometry(0.75, 0.3, 0.12, 24), cm); anv.position.y = 11 * S - 0.04; cb.add(anv);
      cb.position.set(-2.3, 0, -0.5); sc.add(cb);
      a.label("Cumulonimbo", [-2.3, 11 * S + 0.2, -0.5], "s");
      // perfil de temperatura
      var X = function (Tk) { return 1.05 + (Tk - 180) / 120 * 1.7; }, prof = [];
      for (var h = 0; h <= 85; h += 0.5) prof.push(new T.Vector3(X(STD(h).T), h * S, 0));
      sc.add(a.line(prof, a.C.star));
      sc.add(a.line([[X(180), 0, 0], [X(300), 0, 0]], a.C.muted));
      [[193.15, "−80 °C"], [233.15, "−40"], [273.15, "0 °C"]].forEach(function (q) {
        sc.add(a.line([[X(q[0]), 0, 0], [X(q[0]), 85 * S, 0]], a.C.muted, { dashed: true, opacity: 0.35 }));
        a.label(q[1], [X(q[0]), -0.14, 0], "s");
      });
      a.label("Temperatura", [X(250), 86 * S + 0.12, 0], "s");
      var ball = new T.Mesh(new T.SphereGeometry(0.075, 20, 14), new T.MeshLambertMaterial({ color: a.C.accent }));
      sc.add(ball);
      var lvl = new T.Mesh(new T.RingGeometry(0.02, 0.78, 48), new T.MeshBasicMaterial({ color: a.C.accent, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false }));
      lvl.rotation.x = -Math.PI / 2; sc.add(lvl);
      var tie = a.line([[0.78, 0, 0], [1, 0, 0]], a.C.accent); sc.add(tie);
      return function (t, dt) {
        mol.rotation.y += dt * 0.15;
        var s = STD(cur), x = X(s.T), y = cur * S;
        ball.position.set(x, y, 0); lvl.position.y = y;
        tie.geometry.setFromPoints([new T.Vector3(0.78, y, 0), new T.Vector3(x, y, 0)]);
      };
    });
    var r = $("#atm-r", el);
    function up() {
      cur = Number(r.value);
      var s = STD(cur), Pc = s.P / 100;
      $("#atm-r-o", el).textContent = f(cur, cur % 1 ? 1 : 0) + " km";
      $("#atm-t", el).textContent = f(s.T - 273.15, 1) + " °C";
      $("#atm-p", el).textContent = (Pc >= 10 ? f(Pc, 0) : Pc >= 0.1 ? f(Pc, 2) : f(Pc, 4)) + " hPa";
      $("#atm-d", el).textContent = (s.rho >= 0.01 ? f(s.rho, 3) : s.rho.toExponential(1).replace(".", ",").replace("e-", " × 10⁻").replace(/(\d)$/, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; })) + " kg/m³";
      var m = 100 * s.P / 101325;
      $("#atm-m", el).textContent = (m >= 1 ? f(m, 0) : f(m, 3)) + " %";
      $("#atm-x", el).textContent = cur < 11 ? "Troposfera: la temperatura baja unos 6,5 °C por kilómetro porque el aire se calienta desde el suelo. Aquí está casi todo el vapor de agua y casi todo el tiempo atmosférico." :
        cur < 20 ? "Tropopausa: la temperatura deja de bajar. Esta tapa estable frena las corrientes ascendentes de las tormentas." :
        cur < 47 ? "Estratosfera: la temperatura sube con la altura porque el ozono absorbe la radiación ultravioleta del Sol. Aire muy seco y estable." :
        cur < 51 ? "Estratopausa: el máximo de temperatura de la capa media, cerca de 0 °C." :
        "Mesosfera: la temperatura vuelve a bajar hasta el punto más frío de la atmósfera, unos −90 °C. Aquí se queman la mayoría de los meteoros.";
    }
    r.addEventListener("input", up); up();
  };

  /* ══════════ 2. Las estaciones: inclinación del eje e insolación ══════════ */
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], DM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function fecha(n) { var m = 0; while (n > DM[m]) { n -= DM[m]; m++; } return n + " " + MES[m]; }
  var EPS = 23.44 * Math.PI / 180, S0 = 1361;
  function solar(n, latDeg) {
    var lam = 2 * Math.PI * (n - 172) / 365.25, dec = Math.asin(Math.sin(EPS) * Math.cos(lam)), phi = latDeg * Math.PI / 180;
    var x = -Math.tan(phi) * Math.tan(dec), h0 = x >= 1 ? 0 : x <= -1 ? Math.PI : Math.acos(x);
    var E = 1 + 0.033 * Math.cos(2 * Math.PI * n / 365);
    var Q = S0 / Math.PI * E * (h0 * Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.sin(h0));
    return { lam: lam, dec: dec * 180 / Math.PI, alt: 90 - Math.abs(latDeg - dec * 180 / Math.PI), horas: 24 * h0 / Math.PI, Q: Math.max(0, Q) };
  }
  FIGS.estaciones3d = function (el) {
    var n = 172, lat = 40.4, ctl = { rebuild: null };
    stage(el, {
      top: range("est-n", 1, 365, 1, n, "Día del año", "") + range("est-l", -90, 90, 0.5, lat, "Latitud", ""),
      bottom: readouts([["est-d", "declinación del Sol"], ["est-a", "altura del Sol a mediodía"], ["est-h", "horas de luz"], ["est-q", "insolación media del día (tope de la atmósfera)"]]),
      ratio: "16 / 10", dist: 10, th: 0.35, ph: 1.25, amb: 0.14, dir: 1.15,
      foot: "La Tierra está a escala y el Sol no: en la realidad está a 11 700 diámetros terrestres. Constante solar: 1361 W/m² (Kopp y Lean, 2011)."
    }, function (a) {
      var T = a.T, sc = a.scene, R = 1.6;
      var axis = new T.Group(); axis.rotation.z = -EPS; sc.add(axis);  // eje inclinado hacia +x
      var spin = new T.Group(); axis.add(spin);
      spin.add(new T.Mesh(new T.SphereGeometry(R, 64, 40), new T.MeshLambertMaterial({ color: 0x3f74b0 })));
      var gm = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
      for (var lo = 0; lo < 360; lo += 30) {
        var pts = []; for (var la = -90; la <= 90; la += 5) { var p = la * Math.PI / 180, l = lo * Math.PI / 180; pts.push(new T.Vector3(R * 1.003 * Math.cos(p) * Math.cos(l), R * 1.003 * Math.sin(p), R * 1.003 * Math.cos(p) * Math.sin(l))); }
        spin.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), gm));
      }
      function circle(latD, col, op, r0) {
        var p = latD * Math.PI / 180, pts = [];
        for (var k = 0; k <= 96; k++) { var l = k / 96 * 6.2832; pts.push(new T.Vector3((r0 || R * 1.004) * Math.cos(p) * Math.cos(l), (r0 || R * 1.004) * Math.sin(p), (r0 || R * 1.004) * Math.cos(p) * Math.sin(l))); }
        return new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: col, transparent: true, opacity: op }));
      }
      axis.add(circle(0, 0xffffff, 0.9));
      [23.44, -23.44].forEach(function (q) { axis.add(circle(q, 0xffd27a, 0.85)); });
      [66.56, -66.56].forEach(function (q) { axis.add(circle(q, 0xbfe0ff, 0.85)); });
      axis.add(a.line([[0, -R * 1.35, 0], [0, R * 1.35, 0]], a.C.ink));
      var myLat = new T.Mesh(new T.TorusGeometry(1, 0.018, 8, 96), new T.MeshBasicMaterial({ color: a.C.dark ? 0xff7a6b : 0xd93a2b }));
      myLat.rotation.x = Math.PI / 2; axis.add(myLat);
      var dot = new T.Mesh(new T.SphereGeometry(0.07, 16, 12), new T.MeshBasicMaterial({ color: a.C.dark ? 0xff7a6b : 0xd93a2b })); axis.add(dot);
      var sunM = new T.Mesh(new T.SphereGeometry(0.45, 32, 20), new T.MeshBasicMaterial({ color: 0xffc23d })); sc.add(sunM);
      var rays = new T.Group(); sc.add(rays);
      for (var j = -2; j <= 2; j++) rays.add(a.line([[2.1, j * 0.45, 0], [4.6, j * 0.45, 0]], new T.Color(0xffb020), { dashed: true, opacity: 0.8 }));
      var sub = new T.Mesh(new T.SphereGeometry(0.06, 12, 10), new T.MeshBasicMaterial({ color: 0xffe08a })); sc.add(sub);
      var lN = a.label("Polo Norte", [0, 0, 0], "s");
      var lT = a.label("Trópico de Cáncer", [0, 0, 0], "s"), lS = a.label("Sol", [0, 0, 0], "b"), lY = a.label("Tú", [0, 0, 0]);
      return function (t, dt) {
        spin.rotation.y += dt * 0.25;
        var s = solar(n, lat), dir = new T.Vector3(Math.cos(s.lam), 0, -Math.sin(s.lam));
        a.sun.position.copy(dir).multiplyScalar(10);
        sunM.position.copy(dir).multiplyScalar(5.2);
        lS.pos.copy(dir).multiplyScalar(5.2).add(new T.Vector3(0, 0.75, 0));
        rays.rotation.y = s.lam;
        var p = lat * Math.PI / 180;
        myLat.scale.set(R * 1.006 * Math.cos(p), R * 1.006 * Math.cos(p), 1); myLat.position.y = R * 1.006 * Math.sin(p);
        // punto del observador a mediodía: en el meridiano que mira al Sol
        axis.updateMatrixWorld();
        var loc = axis.worldToLocal(dir.clone().add(axis.position)); var lon = Math.atan2(loc.z, loc.x);
        dot.position.set(R * 1.01 * Math.cos(p) * Math.cos(lon), R * 1.01 * Math.sin(p), R * 1.01 * Math.cos(p) * Math.sin(lon));
        lY.pos.copy(dot.position).multiplyScalar(1.12).applyMatrix4(axis.matrixWorld);
        var dr = s.dec * Math.PI / 180;
        sub.position.set(R * 1.02 * Math.cos(dr) * Math.cos(lon), R * 1.02 * Math.sin(dr), R * 1.02 * Math.cos(dr) * Math.sin(lon)).applyMatrix4(axis.matrixWorld);
        lN.pos.set(0, R * 1.5, 0).applyMatrix4(axis.matrixWorld);
        lT.pos.set(R * 1.08 * Math.cos(EPS) * Math.cos(lon + 1.2), R * 1.08 * Math.sin(EPS), R * 1.08 * Math.cos(EPS) * Math.sin(lon + 1.2)).applyMatrix4(axis.matrixWorld);
      };
    });
    var rn = $("#est-n", el), rl = $("#est-l", el);
    function up() {
      n = Number(rn.value); lat = Number(rl.value);
      var s = solar(n, lat);
      $("#est-n-o", el).textContent = fecha(n);
      $("#est-l-o", el).textContent = f(Math.abs(lat), 1) + "° " + (lat >= 0 ? "N" : "S");
      $("#est-d", el).textContent = f(s.dec, 1) + "°";
      $("#est-a", el).textContent = s.alt > 0 ? f(s.alt, 1) + "°" : "no sale";
      $("#est-h", el).textContent = f(s.horas, 1) + " h";
      $("#est-q", el).textContent = Math.round(s.Q) + " W/m²";
    }
    rn.addEventListener("input", up); rl.addEventListener("input", up); up();
  };

  /* ══════════ 3. Efecto foehn: una parcela de aire cruza la montaña ══════════ */
  function esat(Tc) { return 6.112 * Math.exp(17.67 * Tc / (Tc + 243.5)); }              // hPa (Bolton, 1980)
  function tdOf(e) { var l = Math.log(e / 6.112); return 243.5 * l / (17.67 - l); }
  function pOf(zm) { return 1013.25 * Math.pow(1 - 2.25577e-5 * zm, 5.25588); }
  function foehn(T0, Td0, H) {
    var eps = 0.622, g = 9.81, Lv = 2.5e6, Rd = 287, cp = 1004, dz = 10;
    var e0 = esat(Td0), r = eps * e0 / (pOf(0) - e0), T = T0, z = 0, lcl = null, up = [[0, T0, Td0]];
    while (z < H) {
      var P = pOf(z), Td = tdOf(r * P / (eps + r));
      if (lcl === null && T <= Td) lcl = z;
      if (lcl === null) T -= 0.0098 * dz;
      else {
        var Tk = T + 273.15, es = esat(T), rs = eps * es / (P - es);
        T -= dz * g * (1 + Lv * rs / (Rd * Tk)) / (cp + Lv * Lv * rs * eps / (Rd * Tk * Tk));
        r = rs;
      }
      z += dz;
      var P2 = pOf(z); up.push([z, T, lcl === null ? tdOf(r * P2 / (eps + r)) : T]);
    }
    var Tc = T, rc = lcl === null ? r : eps * esat(Tc) / (pOf(H) - esat(Tc)), down = [];
    for (z = H; z >= 0; z -= dz) {
      var Tz = Tc + 0.0098 * (H - z), Pz = pOf(z);
      down.push([z, Tz, Math.min(Tz, tdOf(rc * Pz / (eps + rc)))]);
    }
    var Tl = down[down.length - 1][1], Tdl = down[down.length - 1][2];
    return { lcl: lcl, Tc: Tc, Tl: Tl, Tdl: Tdl, up: up, down: down, hr0: 100 * esat(Td0) / esat(T0), hrl: 100 * esat(Tdl) / esat(Tl) };
  }
  FIGS.foehn3d = function (el) {
    var st = { T0: 20, Td0: 12, H: 2500 }, res = foehn(20, 12, 2500), dirty = true;
    stage(el, {
      top: range("fo-t", 0, 30, 1, 20, "Temperatura al pie de barlovento", "") + range("fo-d", -10, 30, 1, 12, "Punto de rocío al pie", "") + range("fo-h", 1000, 3500, 100, 2500, "Altura de la montaña", ""),
      bottom: readouts([["fo-b", "base de la nube"], ["fo-c", "temperatura en la cima"], ["fo-l", "temperatura al pie de sotavento"], ["fo-g", "humedad relativa antes → después"]]),
      ratio: "16 / 9", target: [0, 1.1, 0], dist: 10.5, th: 1.42, ph: 1.28,
      foot: "Cálculo: subida adiabática seca (9,8 °C/km) hasta saturar; después, adiabática húmeda con la presión de cada altura; la lluvia se queda en barlovento y la bajada es adiabática seca. Escala vertical exagerada unas 6 veces."
    }, function (a) {
      var T = a.T, sc = a.scene, K = 0.9, Wd = 1.6;
      var hY = function (x) { return st.H / 1000 * K * Math.exp(-(x / Wd) * (x / Wd)); };
      var tg = new T.PlaneGeometry(9, 3.2, 120, 8); tg.rotateX(-Math.PI / 2);
      var terr = new T.Mesh(tg, new T.MeshLambertMaterial({ color: 0x8c8a6c, flatShading: false }));
      sc.add(terr);
      var cloud = new T.Group(), rain = null, plane = new T.Mesh(new T.PlaneGeometry(4.5, 3.2), a.tmat(a.C.accent, 0.12));
      plane.rotation.x = -Math.PI / 2; sc.add(cloud, plane);
      var parcel = new T.Mesh(new T.SphereGeometry(0.16, 24, 16), new T.MeshLambertMaterial({ color: 0xffffff })); sc.add(parcel);
      var path = null;
      a.label("Barlovento", [-3.6, 0.25, 1.7], "b"); a.label("Sotavento", [3.6, 0.25, 1.7], "b");
      a.label("viento →", [-3.6, 0.7, 1.7], "s");
      var lL = a.label("Nivel de condensación", [0, 0, 0], "s"), lC = a.label("", [0, 0, 0]), lP = a.label("", [0, 0, 0]);
      function rebuild() {
        var pa = tg.attributes.position;
        for (var i = 0; i < pa.count; i++) pa.setY(i, hY(pa.getX(i)));
        pa.needsUpdate = true; tg.computeVertexNormals();
        while (cloud.children.length) cloud.remove(cloud.children[0]);
        if (rain) { sc.remove(rain); rain = null; }
        var lclY = res.lcl === null ? null : res.lcl / 1000 * K;
        plane.visible = lclY !== null; lL.hide = lclY === null;
        if (lclY !== null) {
          plane.position.set(-2.25, lclY, 0); lL.pos.set(-3.3, lclY + 0.12, -1.3);
          var xb = -Wd * Math.sqrt(Math.log(hY(0) / Math.max(lclY, 1e-3))), top = hY(0) + 0.35, cm = new T.MeshLambertMaterial({ color: 0xf2f4f8, transparent: true, opacity: 0.93 });
          for (var k = 0; k < 140; k++) {
            var x = xb + Math.random() * (0.25 - xb), zz = (Math.random() - 0.5) * 3, base = Math.max(lclY, hY(x)), y = base + Math.random() * Math.max(0.05, top - base);
            var s = new T.Mesh(new T.SphereGeometry(0.17 + Math.random() * 0.15, 10, 8), cm); s.position.set(x, y, zz); cloud.add(s);
          }
          var N = 260, rp = new Float32Array(N * 3);
          for (var q = 0; q < N; q++) { var rx = xb + Math.random() * (-0.2 - xb); rp[3 * q] = rx; rp[3 * q + 1] = hY(rx) + Math.random() * (lclY - hY(rx) > 0 ? lclY - hY(rx) : 0.3); rp[3 * q + 2] = (Math.random() - 0.5) * 3; }
          var rg = new T.BufferGeometry(); rg.setAttribute("position", new T.BufferAttribute(rp, 3));
          rain = new T.Points(rg, new T.PointsMaterial({ color: 0x3d7fd6, size: 0.04 })); rain.userData.xb = xb; rain.userData.top = lclY; sc.add(rain);
        }
        var pts = []; for (var xx = -4.4; xx <= 4.4; xx += 0.05) pts.push(new T.Vector3(xx, hY(xx) + 0.17, 0.9));
        if (path) sc.remove(path);
        path = a.line(pts, a.C.ink, { dashed: true, opacity: 0.5 }); sc.add(path);
        lC.pos.set(0, hY(0) + (lclY === null ? 0.4 : 0.7), 0.9); lC.set("Cima: " + f(res.Tc, 1) + " °C");
        dirty = false;
      }
      var cold = new T.Color(0x3f7fe0), warm = new T.Color(0xe0503a), cc = new T.Color();
      return function (t, dt) {
        if (dirty) rebuild();
        var u = (t / 9) % 1, x = -4.4 + 8.8 * u, y = hY(x), zm = y / K * 1000, Tp;
        if (x <= 0) { var i = Math.min(res.up.length - 1, Math.round(zm / 10)); Tp = res.up[i][1]; }
        else { var j = Math.min(res.down.length - 1, Math.max(0, Math.round((st.H - zm) / 10))); Tp = res.down[j][1]; }
        parcel.position.set(x, y + 0.17, 0.9);
        cc.copy(cold).lerp(warm, clamp((Tp + 5) / 40, 0, 1)); parcel.material.color.copy(cc);
        lP.pos.set(x, y + 0.5, 0.9); lP.set(f(Tp, 1) + " °C");
        if (rain) {
          var rp = rain.geometry.attributes.position;
          for (var q = 0; q < rp.count; q++) {
            var yy = rp.getY(q) - dt * 1.4, rx = rp.getX(q);
            if (yy < hY(rx)) yy = rain.userData.top;
            rp.setY(q, yy);
          }
          rp.needsUpdate = true;
        }
      };
    });
    var rt = $("#fo-t", el), rd = $("#fo-d", el), rh = $("#fo-h", el);
    function up(e) {
      st.T0 = Number(rt.value); st.Td0 = Number(rd.value); st.H = Number(rh.value);
      if (st.Td0 > st.T0) { if (e && e.target === rt) { st.Td0 = st.T0; rd.value = st.T0; } else { st.T0 = st.Td0; rt.value = st.Td0; } }
      res = foehn(st.T0, st.Td0, st.H); dirty = true;
      $("#fo-t-o", el).textContent = st.T0 + " °C"; $("#fo-d-o", el).textContent = f(st.Td0, 0) + " °C"; $("#fo-h-o", el).textContent = st.H + " m";
      $("#fo-b", el).textContent = res.lcl === null ? "no se forma" : Math.round(res.lcl / 10) * 10 + " m";
      $("#fo-c", el).textContent = f(res.Tc, 1) + " °C";
      $("#fo-l", el).textContent = f(res.Tl, 1) + " °C (" + (res.Tl - st.T0 >= 0 ? "+" : "") + f(res.Tl - st.T0, 1) + ")";
      $("#fo-g", el).textContent = Math.round(res.hr0) + " % → " + Math.round(res.hrl) + " %";
    }
    [rt, rd, rh].forEach(function (x) { x.addEventListener("input", up); }); up();
  };
  FIGS._foehn = foehn;

  /* ══════════ 4. Coriolis en un disco giratorio ══════════ */
  FIGS.coriolis3d = function (el) {
    var w = 0.6, view = "fuera", hemi = 1;
    stage(el, {
      top: seg("co-v", [["fuera", "Vista desde fuera"], ["dentro", "Vista girando con el disco"]]) + seg("co-h", [["1", "Gira como el hemisferio norte"], ["-1", "Gira como el hemisferio sur"]]) +
        range("co-w", 0, 1.2, 0.05, w, "Velocidad de giro del disco", ""),
      bottom: readouts([["co-p", "periodo de una vuelta"], ["co-a", "desvío al llegar al borde"], ["co-s", "hacia dónde se desvía"]]),
      ratio: "16 / 10", dist: 9.5, th: 1.57, ph: 0.75,
      foot: "La bola se lanza desde el centro hacia el borde sin rozamiento. Visto desde fuera va recta (línea azul). Quien gira con el disco ve una curva (línea ocre): esa desviación aparente es el efecto Coriolis."
    }, function (a) {
      var T = a.T, sc = a.scene, R = 3, v = 1.2, flight = R / v;
      var disc = new T.Group(); sc.add(disc);
      var dm = new T.Mesh(new T.CylinderGeometry(R, R, 0.12, 72), new T.MeshLambertMaterial({ color: a.C.dark ? 0x2a3358 : 0xdfe4f1 }));
      dm.position.y = -0.07; disc.add(dm);
      for (var k = 0; k < 12; k++) { var an = k / 12 * 6.2832; disc.add(a.line([[0, 0.001, 0], [R * Math.cos(an), 0.001, R * Math.sin(an)]], a.C.muted, { opacity: 0.4 })); }
      [1, 2, 3].forEach(function (rr) { var p = []; for (var q = 0; q <= 72; q++) p.push([rr * Math.cos(q / 72 * 6.2832), 0.002, rr * Math.sin(q / 72 * 6.2832)]); disc.add(a.line(p, a.C.muted, { opacity: 0.5 })); });
      var mark = new T.Mesh(new T.BoxGeometry(0.35, 0.25, 0.35), new T.MeshLambertMaterial({ color: a.C.bad })); mark.position.set(0, 0.12, -R + 0.3); disc.add(mark);
      var obs = a.label("observador", [0, 0, 0], "s");
      var ball = new T.Mesh(new T.SphereGeometry(0.13, 20, 14), new T.MeshLambertMaterial({ color: a.C.ink })); sc.add(ball);
      var MAX = 400;
      function mk(color, parent) { var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array(MAX * 3), 3)); g.setDrawRange(0, 0); var l = new T.Line(g, new T.LineBasicMaterial({ color: color })); parent.add(l); return l; }
      var inert = mk(a.C.accent, sc), rot = mk(a.C.star, disc);
      var th = 0, ft = 0, n = 0, tmp = new T.Vector3(), launchDir = new T.Vector3(1, 0, 0);
      return function (t, dt) {
        var spin = hemi * w;
        th += spin * dt; disc.rotation.y = th;
        a.thOff = view === "dentro" ? -th : 0;
        ft += dt;
        if (ft > flight + 1.2) { ft = 0; n = 0; inert.geometry.setDrawRange(0, 0); rot.geometry.setDrawRange(0, 0); }
        var d = Math.min(ft, flight) * v;
        ball.position.copy(launchDir).multiplyScalar(d); ball.position.y = 0.13;
        if (ft <= flight && dt > 0 && n < MAX) {
          inert.geometry.attributes.position.setXYZ(n, ball.position.x, 0.02, ball.position.z);
          tmp.copy(ball.position); disc.worldToLocal(tmp);
          rot.geometry.attributes.position.setXYZ(n, tmp.x, 0.03, tmp.z);
          n++;
          inert.geometry.setDrawRange(0, n); rot.geometry.setDrawRange(0, n);
          inert.geometry.attributes.position.needsUpdate = true; rot.geometry.attributes.position.needsUpdate = true;
        }
        tmp.set(0, 0.6, -R + 0.3).applyMatrix4(disc.matrixWorld); obs.pos.copy(tmp);
      };
    });
    bindSeg(el, "co-v", function (v) { view = v; });
    bindSeg(el, "co-h", function (v) { hemi = Number(v); up(); });
    var rw = $("#co-w", el);
    function up() {
      w = Number(rw.value);
      $("#co-w-o", el).textContent = f(w, 2) + " rad/s";
      $("#co-p", el).textContent = w > 0 ? f(2 * Math.PI / w, 1) + " s" : "no gira";
      $("#co-a", el).textContent = Math.round(w * 2.5 * 180 / Math.PI) + "°";
      $("#co-s", el).textContent = w === 0 ? "ninguno" : hemi > 0 ? "a la derecha" : "a la izquierda";
    }
    rw.addEventListener("input", up); up();
  };

  /* ══════════ 5. La circulación general: tres células ══════════ */
  FIGS.circulacion3d = function (el) {
    var mode = "rot";
    var api = stage(el, {
      top: seg("ci-m", [["rot", "Tierra que gira: tres células"], ["fija", "Tierra sin girar: una célula"]]),
      ratio: "16 / 11", dist: 11, th: 1.3, ph: 1.4, amb: 0.75, dir: 0.4,
      bottom: '<p class="w-txt" id="ci-t"></p>',
      foot: "La sección vertical (a la derecha del globo) exagera la altura unas 40 veces: las células llegan a 10–15 km, no a la quinta parte del radio terrestre. Los vientos de superficie son una media anual idealizada."
    }, function (a) {
      var T = a.T, sc = a.scene, R = 1.8, D2R = Math.PI / 180;
      var globe = new T.Mesh(new T.SphereGeometry(R, 64, 40), new T.MeshLambertMaterial({ color: 0x3d6f9e })); sc.add(globe);
      function latLine(la, col, op) { var p = []; for (var k = 0; k <= 96; k++) { var l = k / 96 * 6.2832; p.push([R * 1.002 * Math.cos(la * D2R) * Math.cos(l), R * 1.002 * Math.sin(la * D2R), R * 1.002 * Math.cos(la * D2R) * Math.sin(l)]); } return a.line(p, col, { opacity: op }); }
      var zones = new T.Group(); sc.add(zones);
      [-60, -30, 30, 60].forEach(function (la) { zones.add(latLine(la, 0xffffff, 0.55)); });
      sc.add(latLine(0, 0xffe08a, 0.9));
      var band = new T.Mesh(new T.SphereGeometry(R * 1.004, 64, 6, 0, 6.2832, Math.PI / 2 - 5 * D2R, 10 * D2R), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false }));
      sc.add(band);
      // partículas de superficie
      var N = 1100, P = [], pos = new Float32Array(N * 6), col = new Float32Array(N * 6);
      for (var i = 0; i < N; i++) P.push({ la: (Math.random() * 2 - 1) * 85, lo: Math.random() * 360, age: Math.random() * 3 });
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setAttribute("color", new T.BufferAttribute(col, 3));
      sc.add(new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true })));
      var cT = new T.Color(0xffc23d), cW = new T.Color(0xffffff), cP = new T.Color(0xa9d4ff);
      function wind(la) {
        var s = la >= 0 ? 1 : -1, A = Math.abs(la) * D2R;
        if (mode === "fija") return [0, -s * Math.sin(2 * A) * 6];
        var k = Math.sin(6 * A), amp = Math.abs(la) < 30 ? 7 : Math.abs(la) < 60 ? 10 : 5;
        return [-k * amp, -s * k * amp * 0.45];
      }
      function xyz(la, lo, r, out) { out[0] = r * Math.cos(la * D2R) * Math.cos(lo * D2R); out[1] = r * Math.sin(la * D2R); out[2] = -r * Math.cos(la * D2R) * Math.sin(lo * D2R); return out; }
      // sección vertical (meridiano que mira hacia +x girado)
      var LON0 = 0, sec = new T.Group(); sc.add(sec);
      var curt = new T.Mesh(new T.RingGeometry(R, R * 1.45, 64, 1, -Math.PI / 2, Math.PI), new T.MeshBasicMaterial({ color: a.C.surface, transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false }));
      sec.add(curt);
      var cellsG = new T.Group(); sec.add(cellsG);
      var cells = [];
      function buildCells() {
        while (cellsG.children.length) cellsG.remove(cellsG.children[0]);
        a.clearLabels(fixed); cells = [];
        var defs = mode === "rot" ? [[15, 13, -1, "Hadley", 0xffc23d], [45, 13, 1, "Ferrel", 0xffffff], [75, 13, -1, "Polar", 0xa9d4ff]] : [[45, 43, -1, "Una sola célula", 0xffc23d]];
        defs.forEach(function (d) {
          [1, -1].forEach(function (hs) {
            var c = { c: d[0], w: d[1], dir: d[2], hs: hs, n: 26, color: new T.Color(d[4]) }, pts = [];
            for (var k = 0; k <= 64; k++) { var s = k / 64 * 6.2832; pts.push(cellPt(c, s)); }
            cellsG.add(a.line(pts, c.color, { opacity: 0.55 }));
            var g2 = new T.BufferGeometry(); g2.setAttribute("position", new T.BufferAttribute(new Float32Array(c.n * 3), 3));
            c.pts = new T.Points(g2, new T.PointsMaterial({ color: c.color, size: 0.09 })); cellsG.add(c.pts);
            cells.push(c);
            if (hs > 0) a.label(d[3], cellPt(c, Math.PI / 2).toArray().map(function (v, i) { return i === 0 ? v + 0.25 : v; }), "b");
          });
        });
        if (mode === "rot") {
          [["A", 30], ["B", 60], ["A", -30], ["B", -60]].forEach(function (q) { a.label(q[0], xyz(q[1], -12, R * 1.03, [0, 0, 0]), "b"); });
          a.label("Alisios", xyz(14, -40, R * 1.05, [0, 0, 0])); a.label("Ponientes", xyz(45, -40, R * 1.05, [0, 0, 0])); a.label("Levantes polares", xyz(72, -40, R * 1.05, [0, 0, 0]));
          a.label("Alisios", xyz(-14, -40, R * 1.05, [0, 0, 0])); a.label("Ponientes", xyz(-45, -40, R * 1.05, [0, 0, 0]));
        }
        a.label("ZCIT", xyz(0, -12, R * 1.03, [0, 0, 0]), "b");
      }
      function cellPt(c, s) {
        var la = c.hs * (c.c + c.w * Math.cos(s)), r = R * (1.24 + 0.17 * Math.sin(s));
        return new T.Vector3(r * Math.cos(la * D2R), r * Math.sin(la * D2R), 0);
      }
      var fixed = [];
      buildCells();
      var o3 = [0, 0, 0], o4 = [0, 0, 0];
      return function (t, dt) {
        if (a.need) { a.need = false; buildCells(); }
        for (var i = 0; i < N; i++) {
          var p = P[i], wv = wind(p.la);
          p.age += dt;
          p.lo += wv[0] * dt * 2.2 / Math.max(0.15, Math.cos(p.la * D2R));
          p.la += wv[1] * dt * 2.2;
          if (p.age > 3 || Math.abs(p.la) > 86) { p.la = (Math.random() * 2 - 1) * 85; p.lo = Math.random() * 360; p.age = 0; }
          xyz(p.la, p.lo, R * 1.012, o3);
          xyz(p.la - wv[1] * 0.25, p.lo - wv[0] * 0.25 / Math.max(0.15, Math.cos(p.la * D2R)), R * 1.012, o4);
          pos.set(o3, i * 6); pos.set(o4, i * 6 + 3);
          var cc = mode === "fija" ? cT : Math.abs(p.la) < 30 ? cT : Math.abs(p.la) < 60 ? cW : cP;
          col[i * 6] = cc.r; col[i * 6 + 1] = cc.g; col[i * 6 + 2] = cc.b; col[i * 6 + 3] = cc.r * 0.2; col[i * 6 + 4] = cc.g * 0.2; col[i * 6 + 5] = cc.b * 0.2;
        }
        g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
        cells.forEach(function (c) {
          var pa = c.pts.geometry.attributes.position;
          for (var k = 0; k < c.n; k++) { var v = cellPt(c, k / c.n * 6.2832 + c.dir * t * 0.5); pa.setXYZ(k, v.x, v.y, v.z); }
          pa.needsUpdate = true;
        });
      };
    });
    bindSeg(el, "ci-m", function (v) { mode = v; text(); api.need = true; });
    function text() {
      $("#ci-t", el).textContent = mode === "rot"
        ? "Con rotación, el aire que sube en el ecuador se desvía hacia el este al ir hacia el polo y la célula se cierra hacia los 30°. Resultado: alisios del nordeste y del sudeste, ponientes en latitudes medias y levantes polares. Las altas subtropicales (A) explican los grandes desiertos; las bajas subpolares (B), el tiempo variable de latitudes medias."
        : "Sin rotación no hay fuerza de Coriolis: el aire caliente sube en el ecuador, viaja por arriba hasta el polo, baja y vuelve por la superficie. Es el modelo que propuso George Hadley en 1735, y no es lo que se observa en la Tierra.";
    }
    text();
  };

  /* ══════════ 6. Frentes fríos y cálidos ══════════ */
  FIGS.frente3d = function (el) {
    var kind = "frio";
    var api = stage(el, {
      top: seg("fr-k", [["frio", "Frente frío"], ["calido", "Frente cálido"]]),
      bottom: readouts([["fr-p", "pendiente típica de la superficie frontal"], ["fr-n", "nubes típicas"], ["fr-l", "precipitación"]]) + '<p class="w-txt" id="fr-t"></p>',
      ratio: "16 / 9", target: [0, 0.9, 0], dist: 10.5, th: 1.2, ph: 1.2,
      foot: "Pendientes exageradas unas 30 veces para que se vean. El símbolo sobre el suelo es el que se usa en los mapas del tiempo: triángulos azules para el frente frío y semicírculos rojos para el cálido, apuntando hacia donde avanza."
    }, function (a) {
      var T = a.T, sc = a.scene, root = new T.Group(); sc.add(root);
      var ground = new T.Mesh(new T.PlaneGeometry(10, 4.4), new T.MeshLambertMaterial({ color: a.C.dark ? 0x2b3a2e : 0xc9d3bf }));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -0.001; sc.add(ground);
      var keep = [a.label("avance →", [3.9, 0.15, 2.1], "s")], fl = [];
      function fl1(text, pos, cls) { var L = a.label(text, pos, cls); L.base = L.pos.clone(); fl.push(L); }
      var front = new T.Group(); root.add(front);
      var parts = [];
      var cloudM = new T.MeshLambertMaterial({ color: 0xf1f3f7, transparent: true, opacity: 0.92 });
      function build() {
        while (front.children.length) front.remove(front.children[0]);
        a.clearLabels(keep); fl = [];
        var cold = kind === "frio", sh = new T.Shape();
        if (cold) { // cuña fría detrás (a la izquierda), con la nariz empinada
          sh.moveTo(0, 0); for (var x = 0; x <= 4.5; x += 0.1) sh.lineTo(-x, 1.6 * (1 - Math.exp(-x / 0.7))); sh.lineTo(-4.5, 0); sh.lineTo(0, 0);
        } else {     // cuña fría delante (a la derecha), muy tendida
          sh.moveTo(0, 0); sh.lineTo(5, 1.25); sh.lineTo(5, 0); sh.lineTo(0, 0);
        }
        var wedge = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: false }), a.tmat(0x3f7fe0, 0.38));
        wedge.position.z = -2.1; front.add(wedge);
        fl1("Aire frío", [cold ? -2.6 : 3.4, 0.35, 0], "b");
        fl1("Aire cálido y húmedo", [cold ? 2.4 : -2.6, 0.5, 0], "b");
        // símbolo en el suelo
        var sm = new T.MeshBasicMaterial({ color: cold ? 0x2f6fe0 : 0xd93a2b, side: T.DoubleSide });
        var lineM = new T.Mesh(new T.PlaneGeometry(0.06, 4.2), sm); lineM.rotation.x = -Math.PI / 2; lineM.position.y = 0.01; front.add(lineM);
        for (var k = 0; k < 6; k++) {
          var z = -1.75 + k * 0.7, gm;
          if (cold) { var ts = new T.Shape(); ts.moveTo(0, -0.18); ts.lineTo(0.3, 0); ts.lineTo(0, 0.18); ts.lineTo(0, -0.18); gm = new T.ShapeGeometry(ts); }
          else gm = new T.CircleGeometry(0.18, 20, -Math.PI / 2, Math.PI);
          var sy = new T.Mesh(gm, sm); sy.rotation.x = -Math.PI / 2; sy.position.set(0.02, 0.012, z); front.add(sy);
        }
        // nubes
        var nc = cold ? 70 : 110;
        for (var q = 0; q < nc; q++) {
          var cx, cy, sx, sy2;
          if (cold) {
            var hh = Math.random();
            if (hh < 0.8) { cy = 0.5 + hh * 3.1; cx = 0.1 + Math.random() * 0.7; sx = sy2 = 0.28 + Math.random() * 0.2; }
            else { cy = 2.9 + Math.random() * 0.2; cx = 0.2 + Math.random() * 2.2; sx = 0.45; sy2 = 0.12; }
          } else {
            var u = Math.random() * 4.6, slope = 0.25;
            cx = 0.2 + u; cy = u * slope + 0.3 + Math.random() * (0.5 - u * 0.08) + (u > 3 ? 0.4 : 0); sx = 0.45; sy2 = u > 3 ? 0.04 : 0.13;
          }
          var cl = new T.Mesh(new T.SphereGeometry(1, 12, 8), cloudM); cl.scale.set(sx, sy2, sx); cl.position.set(cx, cy, (Math.random() - 0.5) * 3.8); front.add(cl);
        }
        if (cold) { fl1("Cumulonimbo", [0.5, 3.4, 0], "s"); }
        else { fl1("Nimbostrato", [0.8, 0.95, 0], "s"); fl1("Altostrato", [2.6, 1.45, 0], "s"); fl1("Cirros", [4.2, 2.05, 0], "s"); }
        // lluvia
        var Np = cold ? 220 : 380, rp = new Float32Array(Np * 3);
        for (var j = 0; j < Np; j++) { rp[3 * j] = cold ? -0.3 + Math.random() * 1.1 : Math.random() * 2.2; rp[3 * j + 1] = Math.random() * 0.8; rp[3 * j + 2] = (Math.random() - 0.5) * 4; }
        var rg = new T.BufferGeometry(); rg.setAttribute("position", new T.BufferAttribute(rp, 3));
        rain = new T.Points(rg, new T.PointsMaterial({ color: 0x3d7fd6, size: 0.035 })); front.add(rain);
        // corrientes de aire cálido
        parts = [];
        var Npa = 30, pg = new T.BufferGeometry(); pg.setAttribute("position", new T.BufferAttribute(new Float32Array(Npa * 3), 3));
        flow = new T.Points(pg, new T.PointsMaterial({ color: 0xe0503a, size: 0.11 })); front.add(flow);
        for (var m = 0; m < Npa; m++) parts.push({ s: Math.random(), z: (Math.random() - 0.5) * 3.6 });
      }
      var rain = null, flow = null;
      function warmPath(s) { // posición relativa al frente, s de 0 a 1
        if (kind === "frio") { if (s < 0.35) return [3 - s / 0.35 * 2.8, 0.12]; if (s < 0.8) return [0.25 + (s - 0.35) * 0.4, 0.12 + (s - 0.35) / 0.45 * 2.8]; return [0.45 + (s - 0.8) * 9, 2.95]; }
        if (s < 0.3) return [-3.5 + s / 0.3 * 3.5, 0.12]; var x = (s - 0.3) / 0.7 * 4.8; return [x, 0.12 + x * 0.25 + 0.05];
      }
      a.need = true;
      return function (t, dt) {
        if (a.need) { a.need = false; build(); }
        var xf = kind === "frio" ? -1.2 + ((t * 0.12) % 2.4) : -2.5 + ((t * 0.08) % 1.6);
        front.position.x = xf;
        front.updateMatrixWorld();
        if (rain) { var rp = rain.geometry.attributes.position; for (var j = 0; j < rp.count; j++) { var y = rp.getY(j) - dt * 1.3; rp.setY(j, y < 0 ? 0.8 : y); } rp.needsUpdate = true; }
        if (flow) {
          var fp = flow.geometry.attributes.position;
          parts.forEach(function (p, i) { p.s = (p.s + dt * 0.09) % 1; var q = warmPath(p.s); fp.setXYZ(i, q[0], q[1], p.z); });
          fp.needsUpdate = true;
        }
        fl.forEach(function (L) { L.pos.copy(L.base); L.pos.x += xf; });
      };
    });
    bindSeg(el, "fr-k", function (v) { kind = v; text(); api.need = true; });
    function text() {
      var c = kind === "frio";
      $("#fr-p", el).textContent = c ? "1:50 a 1:100" : "1:150 a 1:300";
      $("#fr-n", el).textContent = c ? "cúmulos y cumulonimbos" : "Ci → Cs → As → Ns";
      $("#fr-l", el).textContent = c ? "intensa, franja estrecha" : "moderada y continua, franja ancha";
      $("#fr-t", el).textContent = c
        ? "El aire frío, más denso, entra como una cuña y levanta de golpe el aire cálido. Al pasar: chubascos fuertes y a veces tormenta, giro del viento (en el hemisferio norte, de suroeste a noroeste), bajada brusca de la temperatura y subida de la presión."
        : "El aire cálido avanza y trepa despacio por encima del aire frío. Los cirros aparecen hasta 1000 km por delante; luego el cielo se cubre y llega una lluvia débil y persistente. Al pasar sube la temperatura y el viento rola de sureste a suroeste.";
    }
    text();
  };

  /* ══════════ 7. Caos: el atractor de Lorenz ══════════ */
  FIGS.lorenz3d = function (el) {
    var rho = 28, ex = 5, reset = true;
    stage(el, {
      top: range("lo-r", 10, 35, 0.5, 28, "Parámetro ρ (intensidad del calentamiento)", "") + range("lo-e", 2, 10, 1, 5, "Diferencia inicial entre las dos simulaciones", "") +
        '<p style="margin:8px 0 0"><button type="button" class="btn ghost" id="lo-b">Volver a empezar</button></p>',
      bottom: readouts([["lo-t", "tiempo simulado"], ["lo-s", "separación entre las dos"], ["lo-g", "veces que ha crecido el error"]]) + '<p class="w-txt" id="lo-x"></p>',
      ratio: "16 / 10", target: [0, 0, 0], dist: 10, th: 1.35, ph: 1.3,
      foot: "Ecuaciones de Lorenz (1963) con σ = 10 y β = 8/3, integradas con Runge-Kutta de orden 4. Las dos simulaciones son idénticas salvo en el valor inicial de x."
    }, function (a) {
      var T = a.T, sc = a.scene, S = 0.1, MAX = 2600, dt0 = 0.005;
      function mk(c) { var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array(MAX * 3), 3)); g.setDrawRange(0, 0); var l = new T.Line(g, new T.LineBasicMaterial({ color: c, transparent: true, opacity: 0.85 })); sc.add(l); return l; }
      var A = mk(a.C.accent), B = mk(a.C.star);
      var hA = new T.Mesh(new T.SphereGeometry(0.09, 16, 12), new T.MeshBasicMaterial({ color: a.C.accent })), hB = new T.Mesh(new T.SphereGeometry(0.09, 16, 12), new T.MeshBasicMaterial({ color: a.C.star }));
      sc.add(hA, hB);
      var axm = a.C.muted;
      sc.add(a.line([[-2.5, -2.6, 0], [2.5, -2.6, 0]], axm, { opacity: 0.4 }), a.line([[0, -2.6, -2.5], [0, -2.6, 2.5]], axm, { opacity: 0.4 }));
      var la = a.label("Simulación A", [0, 0, 0], "s"), lb = a.label("Simulación B", [0, 0, 0], "s");
      var p, q, t, nA;
      function f3(s, out) { out[0] = 10 * (s[1] - s[0]); out[1] = s[0] * (rho - s[2]) - s[1]; out[2] = s[0] * s[1] - 8 / 3 * s[2]; return out; }
      var k1 = [0, 0, 0], k2 = [0, 0, 0], k3 = [0, 0, 0], k4 = [0, 0, 0], tmp = [0, 0, 0];
      function rk(s, h) {
        f3(s, k1); for (var i = 0; i < 3; i++) tmp[i] = s[i] + h / 2 * k1[i];
        f3(tmp, k2); for (i = 0; i < 3; i++) tmp[i] = s[i] + h / 2 * k2[i];
        f3(tmp, k3); for (i = 0; i < 3; i++) tmp[i] = s[i] + h * k3[i];
        f3(tmp, k4); for (i = 0; i < 3; i++) s[i] += h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      }
      function put(l, s, i) { var pa = l.geometry.attributes.position; pa.setXYZ(i, s[0] * S, (s[2] - 25) * S, s[1] * S); }
      var lastUI = 0;
      return function (tt, dt) {
        if (reset) { reset = false; p = [1, 1, 20]; q = [1 + Math.pow(10, -ex), 1, 20]; t = 0; nA = 0; A.geometry.setDrawRange(0, 0); B.geometry.setDrawRange(0, 0); }
        var steps = Math.round(dt / dt0 * 0.9);
        for (var k = 0; k < steps; k++) {
          rk(p, dt0); rk(q, dt0); t += dt0;
          if (k % 2 === 0) {
            if (nA >= MAX) { [A, B].forEach(function (l) { var arr = l.geometry.attributes.position.array; arr.copyWithin(0, 3); }); nA = MAX - 1; }
            put(A, p, nA); put(B, q, nA); nA++;
          }
        }
        A.geometry.setDrawRange(0, nA); B.geometry.setDrawRange(0, nA);
        A.geometry.attributes.position.needsUpdate = true; B.geometry.attributes.position.needsUpdate = true;
        hA.position.set(p[0] * S, (p[2] - 25) * S, p[1] * S); hB.position.set(q[0] * S, (q[2] - 25) * S, q[1] * S);
        la.pos.copy(hA.position).add(new T.Vector3(0, 0.25, 0)); lb.pos.copy(hB.position).add(new T.Vector3(0, -0.25, 0));
        if (tt - lastUI > 0.15 || steps === 0) {
          lastUI = tt;
          var d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), g = d / Math.pow(10, -ex);
          $("#lo-t", el).textContent = f(t, 1);
          $("#lo-s", el).textContent = d < 0.01 ? d.toExponential(1).replace(".", ",") : f(d, 2);
          $("#lo-g", el).innerHTML = g < 1000 ? f(g, 0) : "10<sup>" + Math.round(Math.log10(g)) + "</sup>";
        }
        if (t > 60) reset = true;
      };
    });
    var rr = $("#lo-r", el), re = $("#lo-e", el);
    function up() {
      rho = Number(rr.value); ex = Number(re.value); reset = true;
      $("#lo-r-o", el).textContent = "ρ = " + f(rho, 1);
      $("#lo-e-o", el).innerHTML = "10<sup>−" + ex + "</sup>";
      $("#lo-x", el).textContent = rho < 24.74
        ? "Con ρ por debajo de 24,74 el sistema acaba quieto en un punto fijo: las dos simulaciones convergen y el futuro es predecible."
        : "Con ρ por encima de 24,74 aparece el caos: la trayectoria nunca se repite y la diferencia inicial crece hasta ser tan grande como el propio atractor. Cuanto menor es el error inicial, más tarda, pero acaba ocurriendo.";
    }
    rr.addEventListener("input", up); re.addEventListener("input", up);
    $("#lo-b", el).addEventListener("click", function () { reset = true; });
    up();
  };
})();
