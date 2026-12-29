/* Живой фон: настоящие снимки одной мечети, сведённые по времени суток и погоде.
   Небо движется облаками, вода рябит, идёт дождь или снег. Снимки грузятся только нужные. */
(function () {
  var PW = 1016, PH = 2040, N = ['dawn', 'sunrise', 'day', 'golden', 'sunset', 'night', 'rain', 'snow', 'w-dawn', 'w-sunrise', 'w-day', 'w-golden', 'w-sunset', 'w-night'];
  var TOP = { dawn: [62, 112, 170], sunrise: [177, 176, 192], day: [50, 114, 171], golden: [130, 146, 165], sunset: [93, 87, 116], night: [8, 15, 27], rain: [199, 207, 217], snow: [213, 221, 231] };
  ['dawn', 'sunrise', 'day', 'golden', 'sunset', 'night'].forEach(function (k) { TOP['w-' + k] = TOP[k]; });
  var TINT = { dawn: [118, 134, 172], sunrise: [255, 222, 208], day: [255, 255, 255], golden: [255, 232, 196], sunset: [216, 150, 146], night: [46, 58, 84], rain: [150, 160, 172], snow: [222, 227, 234] };
  ['dawn', 'sunrise', 'day', 'golden', 'sunset', 'night'].forEach(function (k) { TINT['w-' + k] = TINT[k]; });
  var KEY = [[0, 'night'], [6.75, 'night'], [6.9, 'dawn'], [7.95, 'dawn'], [8.3, 'sunrise'], [9.4, 'sunrise'], [10.8, 'day'], [14.7, 'day'], [16.1, 'golden'], [17.1, 'golden'], [17.7, 'sunset'], [18.85, 'sunset'], [19, 'night'], [24, 'night']];
  var sm = function (a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  function day(h) { return sm(7.1, 8.9, h) * (1 - sm(17.3, 18.9, h)); }
  // зимой те же часы, но двор, купол и горы в снегу; пасмурное небо берётся со снежного снимка
  function weights(h, w, win) {
    h = ((h % 24) + 24) % 24; var o = {}, i = 0, add = function (k, v) { if (v > 0.002) o[k] = (o[k] || 0) + v; };
    while (i < KEY.length - 2 && KEY[i + 1][0] <= h) i++;
    var t = sm(KEY[i][0], KEY[i + 1][0], h), D = day(h), P = win ? 'w-' : '', grey = { clouds: 0.3 * D, rain: D, storm: D, fog: D }[w] || 0;
    if (w === 'snow') { add('snow', 1); return o; }
    add(P + KEY[i][1], (1 - t) * (1 - grey)); add(P + KEY[i + 1][1], t * (1 - grey)); add(win ? 'snow' : 'rain', grey); return o;
  }
  function mix(w, tab) { var r = [0, 0, 0], s = 0, k; for (k in w) { s += w[k]; for (var j = 0; j < 3; j++) r[j] += tab[k][j] * w[k]; } return r.map(function (x) { return x / s; }); }
  function lum(c) { var f = function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  var GND = { dawn: [70, 85, 110], sunrise: [186, 162, 152], day: [186, 176, 160], golden: [166, 138, 106], sunset: [98, 80, 92], night: [48, 38, 30], rain: [118, 110, 102], snow: [214, 218, 222], 'w-dawn': [84, 107, 141], 'w-sunrise': [150, 146, 158], 'w-day': [205, 207, 207], 'w-golden': [150, 136, 122], 'w-sunset': [131, 119, 131], 'w-night': [65, 61, 60] };
  function look(h, w, win) {
    var c = mix(weights(h, w, win), TOP), D = day(h), k = w === 'snow' ? 0.2 + 0.8 * D : w === 'storm' ? 0.62 : 1; c = c.map(function (x) { return x * k; });
    return { dark: lum(c) > 0.23, D: D, rgb: c.map(Math.round), gnd: mix(weights(h, w, win), GND).map(Math.round) };
  }
  var POOL = [[300, 1655], [716, 1655], [880, 1825], [150, 1825]];
  var FOOT = 1592, EX = 74; // низ здания на снимке и запас по бокам (зеркальное продолжение стен)
  function Live(cv, get) {
    var g = cv.getContext('2d'), im = {}, off = document.createElement('canvas'), og = off.getContext('2d'), mk = document.createElement('canvas'), mg = mk.getContext('2d'), cur = null, D = 1, W, H, K, X0, Y0, drops = [], flakes = [], rings = [], i, wx = { rain: 0, snow: 0, fog: 0, storm: 0, cum: 0, cir: 0 };
    var need = function (n) { if (!im[n]) { im[n] = new Image(); im[n].decoding = 'async'; im[n].src = 'img/' + n + '.webp'; im[n].onerror = function () { setTimeout(function () { delete im[n]; }, 5000); }; } return im[n]; };
    var ok = function (e) { return e && e.complete && e.naturalWidth > 0; };
    for (i = 0; i < 190; i++) drops.push({ x: Math.random(), y: Math.random(), z: Math.random() });
    for (i = 0; i < 210; i++) flakes.push({ x: Math.random(), y: Math.random(), z: Math.pow(Math.random(), 1.8), p: Math.random() * 6.3 });
    for (i = 0; i < 26; i++) rings.push({ x: Math.random(), y: Math.random(), t: Math.random() });
    var dot = document.createElement('canvas'); dot.width = dot.height = 32; var dg = dot.getContext('2d'), gr = dg.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); dg.fillStyle = gr; dg.fillRect(0, 0, 32, 32);
    function size() {
      W = cv.clientWidth || 390; H = cv.clientHeight || 844; D = Math.max(1.3, Math.min(2, window.devicePixelRatio || 1)); if (W > 700) D = Math.min(D, 1.3); if (cv._lite) D = 1.25;
      var a = Math.round(W * D), b = Math.round(H * D); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; off.width = Math.round(a * 0.75); off.height = Math.round(b * 0.75); }
      if (get().foot) { var ft = get().foot, cx = get().cx || W / 2; K = Math.max(2 * Math.min(cx, W / 2) / (PW + 2 * EX), ft / FOOT); Y0 = ft - FOOT * K; X0 = cx - PW * K / 2; return; } { K = Math.max(W / PW, H / PH); Y0 = (H - PH * K) * (W > H ? 0.42 : 0.5); } X0 = (W - PW * K) / 2;
    }
    var px = function (x) { return X0 + x * K; }, py = function (y) { return Y0 + y * K; };
    function put(c, i) {
      c.drawImage(i, X0, Y0, PW * K, PH * K); if (X0 < 0.5) return; var e = Math.min(1, Math.min(X0 / K + 1, EX + 60) / PW), iw = i.naturalWidth, ih = i.naturalHeight, w = e * PW * K;
      c.save(); c.translate(X0 + 0.4, 0); c.scale(-1, 1); c.drawImage(i, 0, 0, e * iw, ih, 0, Y0, w, PH * K); c.restore();
      c.save(); c.translate(X0 + PW * K - 0.4, 0); c.scale(-1, 1); c.drawImage(i, (1 - e) * iw, 0, e * iw, ih, -w, Y0, w, PH * K); c.restore();
    }
    // продолжение снимка за его краем: мягко размытая земля внизу и пейзаж сбоку
    var ty = document.createElement('canvas'), tg0 = ty.getContext('2d'); ty.width = 48; ty.height = 48;
    function spread(sx, sy, sw, sh, tw, th, dx, dy, dw, dh, fade, vert) {
      if (dw < 2 || dh < 2) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); tg0.clearRect(0, 0, 48, 48); tg0.imageSmoothingQuality = 'high'; tg0.drawImage(cv, sx * D, sy * D, sw * D, sh * D, 0, 0, tw, th); g.imageSmoothingQuality = 'high';
      for (var i = 1; i <= 9; i++) { g.save(); g.beginPath(); var a = fade * (i - 1) / 9, b = i === 9 ? 1e5 : fade * i / 9; if (vert) g.rect(dx * D, (dy + a) * D, dw * D, (b - a) * D); else g.rect((dx + a) * D, dy * D, (b - a) * D, dh * D); g.clip(); g.globalAlpha = i / 9; g.drawImage(ty, 0.5, 0.5, tw - 1, th - 1, dx * D, dy * D, dw * D, dh * D); g.restore(); }
      g.restore();
    }
    function beyond() {
      var xr = X0 + PW * K + EX * K, yb = Y0 + PH * K, f = 70 * K * 2; if (xr < W - 1) spread(xr - 150 * K, 0, 150 * K, Math.min(H, yb), 3, 40, xr - f, 0, W - xr + f, Math.min(H, yb), f, false);
      if (yb < H - 1) spread(0, yb - 120 * K, W, 120 * K, 14, 3, 0, yb - f, W, H - yb + f, f, true);
    }
    function photo(c, name, a) { if (a <= 0.003 || !ok(need(name))) return; c.globalAlpha = a; put(c, im[name]); }
    function band(n, y, h, x, a) { // бесшовная лента облаков
      if (a <= 0.01 || !ok(need(n))) return; var img = im[n]; h *= K * 2.4; var w = h * img.naturalWidth / img.naturalHeight; x = -(((x % w) + w) % w); og.globalAlpha = a;
      for (var q = x; q < W; q += w) og.drawImage(img, q, py(y), w, h);
    }
    function pool(c) { c.beginPath(); POOL.forEach(function (p, j) { c[j ? 'lineTo' : 'moveTo'](px(p[0]), py(p[1])); }); c.closePath(); }
    this.draw = function (T, dt) {
      size(); var s = get(), h = ((s.hour % 24) + 24) % 24, w = s.weather || 'clear', D0 = day(h), win = !!s.win, wn = win ? 'w-night' : 'night', tw = weights(h, w, win), k, f = cur ? 1 - Math.exp(-dt * 3.2) : 1, nt = 1 - D0;
      if (!cur) cur = {}; N.forEach(function (n) { cur[n] = (cur[n] || 0) + ((tw[n] || 0) - (cur[n] || 0)) * f; });
      var tg = { rain: w === 'rain' ? 0.75 : w === 'storm' ? 1 : 0, snow: w === 'snow' ? 1 : 0, fog: w === 'fog' ? 1 : 0, storm: w === 'storm' ? 1 : 0, cum: { clear: 0, clouds: 1, rain: 0.5, storm: 0.75, snow: 0.3, fog: 0.25 }[w], cir: { clear: 0.85, clouds: 0.5, rain: 0.2, storm: 0.1, snow: 0.2, fog: 0 }[w] };
      for (k in wx) wx[k] += (tg[k] - wx[k]) * f;
      g.setTransform(D, 0, 0, D, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = 'rgb(' + mix(tw, TOP).map(Math.round) + ')'; g.fillRect(0, 0, W, H);
      var acc = 0; N.forEach(function (n) { if (cur[n] > 0.003 && ok(need(n))) { acc += cur[n]; photo(g, n, Math.min(1, cur[n] / acc)); } });
      // снег ночью: синяя тень и тёплый свет окон с ночного снимка
      if (cur.snow > 0.01 && nt > 0.02) { g.globalAlpha = cur.snow * nt; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#26365c'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighten'; photo(g, wn, cur.snow * nt); g.globalCompositeOperation = 'source-over'; }
      if (wx.storm > 0.01) { g.globalAlpha = 0.42 * wx.storm; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#3c4a60'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
      // облака только по небу, за куполом и минаретами
      if (ok(need('mask'))) {
        og.setTransform(D * 0.75, 0, 0, D * 0.75, 0, 0); og.globalCompositeOperation = 'source-over'; og.globalAlpha = 1; og.clearRect(0, 0, W, H);
        band('cirrus', 60, 330, T * 5 + 120, wx.cir * (0.55 + 0.45 * D0)); band('cirrus', 480, 230, T * 3.2 + 560, wx.cir * 0.6);
        band('cumulus', 560, 210, T * 6 + 300, wx.cum * 0.95); band('cumulus', 330, 330, T * 10 + 40, wx.cum * (w === 'clouds' ? 0.9 : 0.6));
        var tn = mix(tw, TINT); if (w === 'snow') tn = tn.map(function (v, j) { return v * D0 + [58, 70, 96][j] * nt; });
        og.globalCompositeOperation = 'source-atop'; og.globalAlpha = 0.45 + 0.42 * nt; og.fillStyle = 'rgb(' + tn.map(Math.round) + ')'; og.fillRect(0, 0, W, H);
        og.globalCompositeOperation = 'destination-in'; og.globalAlpha = 1; og.globalCompositeOperation = 'destination-in'; if (X0 > 0.5) { mg.setTransform(1, 0, 0, 1, 0, 0); mg.clearRect(0, 0, mk.width, mk.height); mk.width = off.width; mk.height = off.height; mg.setTransform(D * 0.75, 0, 0, D * 0.75, 0, 0); put(mg, im.mask); og.setTransform(1, 0, 0, 1, 0, 0); og.drawImage(mk, 0, 0); } else og.drawImage(im.mask, X0, Y0, PW * K, PH * K);
        g.globalAlpha = nt > 0.6 ? 0.75 : 0.95; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(off, 0, 0, cv.width, cv.height); g.setTransform(D, 0, 0, D, 0, 0);
      }
      // мягкое сияние низкого солнца
      var low = ((cur.golden || 0) + (cur.sunrise || 0) + (cur['w-golden'] || 0) + (cur['w-sunrise'] || 0)) * (0.2 + 0.05 * Math.sin(T * 0.6)); if (low > 0.01) { var r = g.createRadialGradient(-20, py(900), 0, -20, py(900), W * 1.15); r.addColorStop(0, 'rgba(255,214,150,' + low + ')'); r.addColorStop(1, 'rgba(255,214,150,0)'); g.globalAlpha = 1; g.globalCompositeOperation = 'screen'; g.fillStyle = r; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
      // рябь: ряды воды смещаются, ближе к нам сильнее
      if (wx.snow < 0.6 && !get().foot) {
        g.save(); pool(g); g.clip(); g.globalAlpha = 1; var y0 = py(1655), y1 = Math.min(H, py(1825)); g.setTransform(1, 0, 0, 1, 0, 0);
        for (var y = y0; y < y1; y++) { var q = (y - y0) / (py(1825) - y0), dx = (Math.sin(y * (2.3 - q) + T * 2.1) * 0.8 + Math.sin(y * 0.83 - T * 1.35) * 0.7) * (0.5 + q * 1.1) * D, sy = Math.round(y * D), sh = Math.ceil(D); if (sy + sh <= cv.height) g.drawImage(cv, 0, sy, cv.width, sh, dx, sy, cv.width, sh); }
        g.restore();
        if (wx.rain > 0.05) { g.lineWidth = 0.7; g.strokeStyle = '#ffffff'; for (i = 0; i < rings.length; i++) { var R = rings[i]; R.t += dt * 1.5; if (R.t > 1) { R.t = 0; R.x = Math.random(); R.y = Math.random(); } var ry = 1600 + R.y * 400, z = 0.4 + R.y * 0.9, rx = R.x * PW; g.globalAlpha = (1 - R.t) * 0.5 * wx.rain; g.beginPath(); g.ellipse(px(rx), py(ry), (1 + R.t * 9) * z, (0.4 + R.t * 2.8) * z, 0, 0, 6.3); g.stroke(); } }
      }
      // живой свет ламп
      var lamp = Math.max((cur.night || 0) + (cur['w-night'] || 0), ((cur.dawn || 0) + (cur['w-dawn'] || 0)) * 0.5, (cur.snow || 0) * nt); if (lamp > 0.05) { g.globalCompositeOperation = 'screen'; [[508, 1470, 200], [508, 1230, 150], [250, 1300, 90], [758, 1300, 90]].forEach(function (L, j) { var a = lamp * (0.14 + 0.05 * Math.sin(T * (1.7 + j * 0.31) + j * 2) + 0.03 * Math.sin(T * 5.3 + j)), r = g.createRadialGradient(px(L[0]), py(L[1]), 0, px(L[0]), py(L[1]), L[2] * K); r.addColorStop(0, 'rgba(255,184,96,' + a + ')'); r.addColorStop(1, 'rgba(255,184,96,0)'); g.globalAlpha = 1; g.fillStyle = r; g.fillRect(px(L[0] - L[2]), py(L[1] - L[2]), 2 * L[2] * K, 2 * L[2] * K); }); g.globalCompositeOperation = 'source-over'; }
      if (get().foot) { g.globalAlpha = 1; beyond(); }
      if (wx.fog > 0.01) {
        var fc = 'rgba(' + [214, 221, 227].map(function (v, j) { return Math.round(v * D0 + [52, 64, 84][j] * nt); }), F = g.createLinearGradient(0, py(500), 0, py(1750)); F.addColorStop(0, fc + ',.82)'); F.addColorStop(0.45, fc + ',.62)'); F.addColorStop(1, fc + ',.12)'); g.globalAlpha = wx.fog; g.fillStyle = F; g.fillRect(0, 0, W, H);
        if (ok(need('cirrus'))) [[760, 760, 9, 0.5], [1080, 620, -13, 0.42], [1380, 460, 17, 0.3]].forEach(function (B) { var bh = B[1] * K * 1.2, bw = bh * im.cirrus.naturalWidth / im.cirrus.naturalHeight, x = -((((T * B[2]) % bw) + bw) % bw); g.globalAlpha = wx.fog * B[3] * (0.35 + 0.65 * D0); for (var q = x; q < W; q += bw) g.drawImage(im.cirrus, q, py(B[0]), bw, bh); });
      }
      if (wx.rain > 0.02) { g.strokeStyle = '#eef4fa'; g.lineCap = 'round'; for (i = 0; i < drops.length; i++) { var d = drops[i], v = 0.95 + d.z * 0.9; d.y += v * dt; if (d.y > 1.05) { d.y = -0.08; d.x = Math.random() * 1.1; } var len = 9 + d.z * 22, X = d.x * W - d.y * 26, Y = d.y * H; g.globalAlpha = (0.1 + d.z * 0.26) * wx.rain; g.lineWidth = 0.5 + d.z * 0.7; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - len * 0.055, Y + len); g.stroke(); } }
      if (wx.snow > 0.02) { for (i = 0; i < flakes.length; i++) { var n = flakes[i], v2 = 0.035 + n.z * 0.1; n.y += v2 * dt; if (n.y > 1.03) { n.y = -0.03; n.x = Math.random(); } var S = 1.6 + n.z * 7, sx = ((n.x + Math.sin(T * (0.35 + n.z * 0.4) + n.p) * 0.022 + T * 0.004) % 1.04) * W; g.globalAlpha = (n.z > 0.75 ? 0.42 : 0.85) * wx.snow; g.drawImage(dot, sx - S / 2, n.y * H - S / 2, S, S); } }
      if (wx.storm > 0.5) { var c = T % 7.3, fl = c < 0.27 ? 0.5 : c < 0.75 ? 0.5 * (0.75 - c) / 0.48 : 0; if (fl > 0.01) { var Q = g.createRadialGradient(W * 0.72, py(420), 0, W * 0.72, py(420), H * 0.62); Q.addColorStop(0, 'rgba(226,234,255,' + fl + ')'); Q.addColorStop(1, 'rgba(190,206,244,' + fl * 0.16 + ')'); g.globalCompositeOperation = 'screen'; g.globalAlpha = 1; g.fillStyle = Q; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; } }
      g.globalAlpha = 1; return N.every(function (n) { return !(tw[n] > 0.01) || ok(im[n]); });
    };
  }
  window.Foto = {
    look: look,
    start: function (cv, get) {
      var L = new Live(cv, get), last = 0, mq = window.matchMedia('(prefers-reduced-motion: reduce)'), ready = false, pt = 0, avg = 16, n = 0;
      function tick(t) {
        requestAnimationFrame(tick); if (pt && t - pt < 250) { avg += (t - pt - avg) * 0.03; if (++n > 150) cv._lite = avg > 30 || (cv._lite && avg > 20); } pt = t;
        if (get().hidden || document.hidden || t - last < (cv._lite ? 66 : get().foot ? 40 : 31)) return; if (mq.matches && ready && t - last < 1500) return;
        var dt = last ? Math.min(0.1, (t - last) / 1000) : 0.03; last = t; ready = L.draw(mq.matches ? 40 : 40 + t / 1000, dt); if (ready) cv.dataset.ready = '1';
      }
      requestAnimationFrame(tick);
    }
  };
})();
