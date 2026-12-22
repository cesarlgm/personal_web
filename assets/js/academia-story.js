/* Scroll story for content/blogs/academia/us_academia(.es).md
   Each .ds block has a sticky chart (.ds-plot[data-chart]) and .ds-step elements; the step in view sets the
   chart state. Labels come from the JSON block #ds-labels in the post, so both languages share this file.
   Numbers: Garro-Marin, Kahn and Lang. Points in PAY and PREM are read off Figure 1 (percentile, log points),
   HIST off Figure 2 (percent of moves per bin). Restricted SDR microdata is never used here. */
(function () {
  "use strict";
  var L = JSON.parse(document.getElementById("ds-labels").textContent);
  var still = matchMedia("(prefers-reduced-motion: reduce)");
  var PAY = {
    uni: [[4.9, .256], [14, .129], [23, .094], [32.4, .048], [41.3, -.006], [51.9, -.063], [60.6, -.049], [72.9, -.084], [87.3, -.154]],
    col: [[5, .163], [14.3, .045], [22.9, .022], [32.2, .032], [42.5, -.012], [53.4, -.039], [55, -.004], [74.9, -.067], [98.9, -.111]]
  };
  var PREM = {
    uni: [[3.2, .09], [7.6, .147], [11, .088], [14.7, .101], [19.5, .084], [23.5, .041], [25.7, .119], [29.9, .06], [34, .112], [37.9, .018], [42.5, .103], [50.8, .004], [60.9, -.01], [72.9, .068], [80.9, .022], [92.1, .016]],
    col: [[2.9, .017], [7.9, .069], [10.8, .056], [15, .062], [19.5, -.02], [25.7, .035], [29.9, .003], [33.9, .032], [38, .06], [41.9, .019], [43.9, .005], [54.9, -.004], [74.4, -.009], [98.9, .051]]
  };
  var HIST = [1.1, .96, .5, .5, .66, .8, 1.1, 2.5, 2.57, 3.84, 3.7, 3.7, 5.47, 6.05, 5.6, 13, 3.6, 9.15, 4.8, 5.6, 3.9, 4.35, 2.66, 3, 1.8, 2.06, .66, .73, .66, .58, 2.06];
  var MID = 15, NEAR = [10, 21]; /* bin around zero; bins with a change in log rank below 1 */

  function pct(v) { return (Math.exp(v) - 1) * 100; }
  function sign(v) { v = Math.round(v); return (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v) + "%"; }
  function txt(x, y, s, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || "ds-t") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + s + "</text>"; }
  function line(x1, y1, x2, y2, cls) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '"/>'; }
  function layer(on, s) { return '<g class="ds-layer" data-on="' + on + '">' + s + "</g>"; }

  /* least-squares quadratic, as in the paper's figures */
  function fit(d) {
    var m = [0, 1, 2].map(function (i) {
      return [0, 1, 2].map(function (j) { return d.reduce(function (s, p) { return s + Math.pow(p[0] / 100, i + j); }, 0); })
        .concat(d.reduce(function (s, p) { return s + p[1] * Math.pow(p[0] / 100, i); }, 0));
    });
    for (var i = 0; i < 3; i++) {
      var q = m[i][i]; m[i] = m[i].map(function (v) { return v / q; });
      for (var k = 0; k < 3; k++) if (k !== i) { var f = m[k][i]; m[k] = m[k].map(function (v, j) { return v - f * m[i][j]; }); }
    }
    return m.map(function (r) { return r[3]; });
  }
  var F = { pu: fit(PAY.uni), pc: fit(PAY.col), ru: fit(PREM.uni), rc: fit(PREM.col) };
  function at(c, x) { return c[0] + c[1] * x / 100 + c[2] * x * x / 1e4; }
  function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }

  /* ---- Chapter 1: pay by ranking, then the premium ---- */
  /* Animated illustration (not data): one professor moves from a mid-ranked university to an elite one, then to a mid-ranked one. The opening line comes first.
     p is the time in ms since the step came into view; PLAY is the length of the animation. */
  var PLAY = 11000;
  function ease(k) { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); }
  function follow(w, h, p) {
    var sm = w < 500, x1 = w * (sm ? .32 : .2), x2 = w * (sm ? .6 : .52), x3 = w * .85, floor = h - 76, lo = floor - 34, hi = 66, s = "";
    function pt(up, u) { /* curve between two jobs, bulging upwards */
      var a = up ? [x1, lo] : [x2, hi], b = up ? [x2, hi] : [x3, lo], c = [up ? x1 : x3, hi], m = [(a[0] + b[0]) / 2 * .4 + c[0] * .6, (lo + hi) / 2 * .4 + c[1] * .6], v = 1 - u;
      return [0, 1].map(function (i) { return v * v * a[i] + 2 * u * v * m[i] + u * u * b[i]; });
    }
    function trail(up, u, cls, fill) {
      if (u <= .14) return "";
      var e = Math.min(u, .84), d = ""; for (var i = 0; i <= 24; i++) d += (i ? "L" : "M") + pt(up, .14 + (e - .14) * i / 24).map(function (v) { return v.toFixed(1); }).join(",");
      var a = pt(up, .84), b = pt(up, .8), g = Math.atan2(a[1] - b[1], a[0] - b[0]) * 180 / Math.PI;
      return '<path d="' + d + '" class="ds-line ' + cls + '"/>' + (u > .84 ? '<path d="M9,0L-5,-8V8z" transform="translate(' + a + ") rotate(" + g + ')" class="' + fill + '"/>' : "");
    }
    function show(o, t) { return '<g opacity="' + o + '">' + t + "</g>"; }
    function uni(x) { return '<path class="ds-uni" d="M' + (x - 24) + "," + (floor + 12) + "L" + x + "," + floor + "L" + (x + 24) + "," + (floor + 12) + "z" + [-18, -7, 4, 14].map(function (d) { return "M" + (x + d) + "," + (floor + 15) + "h5v14h-5z"; }).join("") + "M" + (x - 24) + "," + (floor + 31) + 'h48v4h-48z"/>'; }
    var u1 = ease((p - 1900) / 1400), u2 = ease((p - 3700) / 1400), me = u2 > 0 ? pt(false, u2) : pt(true, u1);
    s += line(10, floor + 35, 10, hi - 18, "ds-axis") + '<path d="M10,' + (hi - 28) + 'l-6,12h12z" fill="var(--df-muted)"/>' + txt(22, hi - 18, L.pay0);
    /* guides from each job to its pay level; the axis segment (drawn at the end) grows with the first move */
    s += line(10, lo, x3 - 18, lo, "ds-guide") + show(ease((p - 2900) / 400), line(10, hi, x2 - 18, hi, "ds-guide"));
    [[x1, L.mid], [x2, L.elite], [x3, L.mid]].forEach(function (c) { s += uni(c[0]) + txt(c[0], h - 22, c[1][0], "ds-t ds-strong", "middle") + txt(c[0], h - 5, c[1][1], "ds-t ds-strong", "middle"); });
    s += trail(true, u1, "ds-s-trt ds-thick", "df-trt") + trail(false, u2, "ds-s-down", "ds-f-down");
    /* small screens have no room for these next to the axis labels */
    var arc = h < 270 ? 0 : sm ? 1 - ease((p - 5500) / 400) : 1;
    s += show(arc * ease((p - 2900) / 400), txt(x1 + 4, hi + 17, "\u2191 " + L.rises, "ds-t ds-strong ds-halo", "middle")) + show(arc * ease((p - 4700) / 400), txt(x3 - 4, hi + 17, "\u2193 " + L.falls, "ds-t ds-strong ds-halo", "middle"));
    s += '<g class="ds-person" transform="translate(' + me[0].toFixed(1) + "," + me[1].toFixed(1) + ') scale(1.35)"><circle cy="-8" r="6"/><path d="M-10,13q0,-14 10,-14t10,14z"/></g>';
    /* last beat: the change in pay, marked on the axis, is the premium */
    var k = ease((p - 5900) / 600);
    function side(o, v, y) { return show(o, v.map(function (r, i) { return txt(22, y + i * 17, r, "ds-t ds-strong ds-halo"); }).join("")); }
    s += side(k, L.prem, (lo + hi) / 2 + 2);
    function head(o, v) { return show(o, v.map(function (r, i) { return txt(w / 2, 22 - 21 * (v.length - 1 - i), r, "ds-see", "middle"); }).join("")); }
    /* finale: the premium leaves the axis, turns on its side and lands, at the same length, at the end of a salary bar;
       the rest of the bar then lights up */
    var mv = ease((p - 7600) / 1500), out = ease((p - 7900) / 500), own = ease((p - 9700) / 800);
    var th = Math.min(60, h * .2), by = h / 2 - th / 2 + 8, len = lo - hi, rest = w - len, y1 = u1 > 0 ? pt(true, u1)[1] : lo;
    function to(a, b) { return a + (b - a) * mv; }
    function box(x, y, bw, bh, cls) { return '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" class="' + cls + '"/>'; }
    var bar = show(ease((p - 8450) / 400), txt(0, by - 14, L.sal, "ds-t ds-strong") + box(0, by, w, th, "ds-salary")) +
      show(own, box(0, by, rest, th, "ds-ink") + txt(rest / 2, by + th + 27, L.qual, "ds-see", "middle")) +
      show(ease((p - 9200) / 400), txt(len < 110 ? w : w - len / 2, by + th + 26, L.prem.join(" "), "ds-t ds-strong", len < 110 ? "end" : "middle"));
    var gain = u1 > 0 ? '<g opacity="' + (1 - .45 * own) + '" transform="translate(' + to(10, w - len / 2) + "," + to((lo + y1) / 2, by + th / 2) + ") rotate(" + 90 * mv + ')">' + box(-to(7, th) / 2, -(lo - y1) / 2, to(7, th), lo - y1, "df-trt") + "</g>" : "";
    return head(ease(p / 500) * (1 - ease((p - 5400) / 400)), sm ? L.see : [L.see.join(" ")]) + head(k * (1 - out), L.meas) + head(ease((p - 8300) / 600), L.net) +
      show(ease((p - 1000) / 600) * (1 - out), s) + bar + gain;
  }

  /* the institution's share of pay differences, counting up; p is the time in ms */
  function variance(w, h, p) {
    var v = 8.5 * ease((p - 200) / 1800), y = h / 2 + 10;
    return txt(w / 2, y, v.toFixed(1).replace(".", L.v85.charAt(1)) + "%", "ds-num ds-big", "middle") +
      txt(w / 2, y + 40, L.where[0], "ds-see", "middle") + txt(w / 2, y + 64, L.where[1], "ds-see", "middle");
  }

  function ranking(w, h, t, gap) {
    var l = 44, r = 10, top = 14, bot = 34, s = "", lo = -18, hi = 34;
    function X(x) { return l + (w - l - r) * x / 100; }
    function Y(v) { return top + (h - top - bot) * (hi - v) / (hi - lo); }
    function curve(c, b) { var d = ""; for (var x = 4; x <= b; x += 2) d += (d ? "L" : "M") + X(x).toFixed(1) + "," + Y(pct(at(c, x))).toFixed(1); return d; }
    function dots(d, cls, o) {
      return '<g opacity="' + o + '"' + (o < .5 ? ' pointer-events="none"' : "") + ">" + d.map(function (p) {
        return '<circle class="ds-dot ' + cls + '" cx="' + X(p[0]) + '" cy="' + Y(pct(p[1])) + '" r="5.5" data-tip="' + (cls === "df-trt" ? L.uni : L.col) + ". " + L.rank + " " + Math.round(p[0]) + ": " + sign(pct(p[1])) + '"/>';
      }).join("") + "</g>";
    }
    for (var g = -10; g <= 30; g += 10) s += line(l, Y(g), w - r, Y(g), g ? "ds-grid" : "ds-axis") + txt(l - 8, Y(g) + 4, sign(g), "ds-t", "end");
    s += txt(l, h - 8, L.best) + txt(w - r, h - 8, L.worst, "ds-t", "end");
    if (t > 0) s += '<path d="' + curve(F.pu, 88) + '" class="ds-line ds-s-trt ds-ghost"/>';
    s += '<path d="' + curve(mix(F.pc, F.rc, t), 98) + '" class="ds-line ds-s-ctrl"/><path d="' + curve(mix(F.pu, F.ru, t), 90) + '" class="ds-line ds-s-trt ds-thick"/>';
    s += dots(PAY.col, "df-ctrl", 1 - t) + dots(PREM.col, "df-ctrl", t) + dots(PAY.uni, "df-trt", 1 - t) + dots(PREM.uni, "df-trt", t);
    if (gap > 0) {
      var a = Y(pct(.256)), b = Y(pct(-.154)), x = X(94);
      s += '<g opacity="' + gap + '"><path d="M' + X(7) + "," + a + "H" + x + "V" + b + "H" + X(89.5) + '" class="ds-bracket"/>' + txt(x - 8, (a + b) / 2 - 16, L.gap, "ds-t ds-strong ds-halo", "end") + "</g>";
    }
    if (t > .7) s += '<g opacity="' + (t - .7) / .3 + '">' + txt(X(19), Y(23), "\u2190 " + L.avgpay, "ds-t ds-strong ds-halo") + txt(X(98), Y(8.2), L.same, "ds-t ds-strong ds-halo", "end") + "</g>";
    return s;
  }

  /* Each step is a mix: opacity of the ranking chart, the animation and the bars, of the gap bracket, and t (0 = average pay, 1 = premium) */
  var MIX = [[1, 0, 0, 0, 0], [1, 0, 0, 1, 0], [1, 0, 0, 0, 0], [0, 1, 0, 0, 0], [1, 0, 0, 0, 1], [0, 0, 1, 0, 1]];
  function pay(svg, w, h, m, p, q) {
    svg.innerHTML = [m[0] && ranking(w, h, m[4], m[3]), m[1] && follow(w, h, p), m[2] && variance(w, h, q)].map(function (s, i) {
      return s ? '<g opacity="' + m[i] + '"' + (m[i] < .5 ? ' pointer-events="none"' : "") + ">" + s + "</g>" : "";
    }).join("");
  }

  /* ---- Chapter 2: moves ---- */
  var cnt = (function () {
    var tot = HIST.reduce(function (a, b) { return a + b; }), raw = HIST.map(function (v) { return v / tot * 100; }), c = raw.map(Math.floor);
    var left = 100 - c.reduce(function (a, b) { return a + b; });
    raw.map(function (v, i) { return [v % 1, i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, left).forEach(function (r) { c[r[1]]++; });
    return c;
  })();
  function moves(svg, w, h) {
    var s = "", c = Math.min(w / 31, (h - 110) / 13), x0 = (w - c * 31) / 2, base = h - 34, far = "", near = "";
    cnt.forEach(function (n, i) {
      for (var k = 0; k < n; k++) {
        var o = '<circle cx="' + (x0 + c * (i + .5)) + '" cy="' + (base - 4 - c * (k + .5)) + '" r="' + c * .42 + '" class="ds-move' + (i === MID ? " ds-mid" : "") + '"/>';
        if (i >= NEAR[0] && i <= NEAR[1]) near += o; else far += o;
      }
    });
    var ax = line(x0, base, x0 + c * 31, base, "ds-axis") + txt(x0, h - 10, "\u2190 " + L.more) + txt(x0 + c * 31, h - 10, L.less + " \u2192", "ds-t", "end");
    s += layer("0 1", ax + '<g class="ds-far">' + far + '</g><g class="ds-near">' + near + "</g>");
    s += layer("0", txt(x0, 34, L.nUp, "ds-num ds-num-s") + txt(x0, 56, L.up, "ds-t ds-strong") + txt(x0 + c * 31, 34, L.nDown, "ds-num ds-num-s", "end") + txt(x0 + c * 31, 56, L.down, "ds-t ds-strong", "end"));
    s += layer("1", txt(x0, 34, L.nNear, "ds-num ds-num-s") + txt(x0, 56, L.near, "ds-t ds-strong"));

    /* average pay change by direction (section 3.2, log points turned into percent) */
    var rows = [[L.toMore, .25, .16], [L.toSame, .11, .14], [L.toLess, .24, .16]], rh = (h - 10) / 3, bw = (w - 56) / 30, b = "";
    rows.forEach(function (r, i) {
      var y = 10 + i * rh, bh = Math.min(26, (rh - 44) / 2);
      b += txt(0, y + 14, r[0], "ds-t ds-strong");
      [[r[1], "df-trt", L.uni], [r[2], "df-ctrl", L.col]].forEach(function (v, j) {
        var yy = y + 24 + j * (bh + 3), ww = pct(v[0]) * bw;
        b += '<rect x="0" y="' + yy + '" width="' + ww + '" height="' + bh + '" rx="4" class="ds-bar ' + v[1] + '" data-tip="' + v[2] + ". " + r[0] + ": " + sign(pct(v[0])) + '"/>' + txt(ww + 8, yy + bh / 2 + 5, sign(pct(v[0])), "ds-t ds-strong");
      });
    });
    s += layer("2", b);

    /* top fifth <-> fourth fifth */
    var lx = Math.min(120, w * .27), d = "", x1 = lx + (w - lx) * .3, x2 = lx + (w - lx) * .72;
    function Y(i) { return 30 + i * (h - 60) / 4; }
    L.tiers.forEach(function (n, i) { var e = i === 0 || i === 3; d += line(lx, Y(i), w, Y(i), e ? "ds-rung ds-rung-on" : "ds-rung") + txt(0, Y(i) + 5, n, e ? "ds-t ds-strong" : "ds-t"); });
    function arrow(x, from, to, lab) {
      var u = to > from ? -1 : 1, y2 = Y(to) + u * 12, y1 = Y(from) - u * 12;
      return line(x, y1, x, y2 + u * 9, "ds-arrow") + '<path d="M' + x + "," + y2 + "l-8," + 13 * u + "h16z" + '" class="df-trt"/><circle cx="' + x + '" cy="' + Y(from) + '" r="7" class="ds-dot df-trt"/>' + txt(x + 14, (Y(1) + Y(2)) / 2 + 9, lab, "ds-num ds-num-s ds-halo");
    }
    s += layer("3", d + arrow(x1, 0, 3, "+20%") + arrow(x2, 3, 0, "+23%"));
    svg.innerHTML = s;
  }

  /* ---- Chapter 3: matching (animated illustration, not data) ----
     Two professors, six universities from most (1) to least (6) prestigious. Each curve is one professor's pay at every
     university and peaks at the best match. n is the step, p the time in ms since it came into view.
     0: the professors try every university, which traces the curves; 1: they go straight to the best match;
     2: that job is closed, so they start elsewhere; 3: it opens and they move, one up and one down, both with a raise. */
  var WHO = [{ name: "profA", best: 2, job: 4, lab: "mUp", dir: "\u2191 ", f: function (d) { return .55 + .42 / (1 + .35 * d * d); } },
    { name: "profB", best: 5, job: 3, lab: "mDown", dir: "\u2193 ", f: function (d) { return .05 + .34 / (1 + .35 * d * d); } }];
  var OPEN = [[1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], [3, 4], [2, 5]], TIME = [4600, 1800, 3400, 3600];
  function match(svg, w, h, n, p) {
    var sm = w < 500, k = sm ? .75 : 1, l = sm ? 40 : 56, gap = (w - l - (sm ? 22 : 34)) / 5, floor = h - 28 - 35 * k - 12, top = 58, s = "";
    function X(u) { return l + (u - 1) * gap; }
    function Y(v) { return floor - (floor - top) * v; }
    function show(o, t) { return o > 0 ? '<g opacity="' + o + '">' + t + "</g>" : ""; }
    function person(x, y) { return '<g class="ds-person" transform="translate(' + x.toFixed(1) + "," + (y - 13).toFixed(1) + ')"><circle cy="-8" r="6"/><path d="M-10,13q0,-14 10,-14t10,14z"/></g>'; }
    s += line(10, floor, w, floor, "ds-axis") + line(10, floor, 10, top - 26, "ds-axis") + '<path d="M10,' + (top - 36) + 'l-6,12h12z" fill="var(--df-muted)"/>' + txt(22, top - 26, L.pay0);
    s += txt(0, h - 5, "\u2190 " + L.more) + txt(w, h - 5, L.less + " \u2192", "ds-t", "end");
    /* universities: filled with an opening, outlined without one */
    var turn = ease((p - 200) / 500), was = OPEN[Math.max(0, n - 1)];
    for (var u = 1; u <= 6; u++) {
      var a = was.indexOf(u) >= 0 ? 1 : 0, b = OPEN[n].indexOf(u) >= 0 ? 1 : 0, o = a + (b - a) * turn;
      var d = "M-24,12L0,0L24,12z" + [-18, -7, 4, 14].map(function (q) { return "M" + q + ",15h5v14h-5z"; }).join("") + "M-24,31h48v4h-48z";
      s += '<g transform="translate(' + X(u) + "," + (floor + 10) + ") scale(" + k + ')"><path d="' + d + '" class="ds-shut" opacity="' + (1 - o) + '"/><path d="' + d + '" class="ds-uni" opacity="' + o + '"/></g>';
    }
    var men = "", labs = "", go = ease((p - 1100) / 1500);
    WHO.forEach(function (c, i) {
      function at(u) { return Y(c.f(u - c.best)); }
      var end = n ? 6 : 1 + 5 * ease((p - 500) / 2600), d = "";
      for (var u = 1; u < end; u += .05) d += (d ? "L" : "M") + X(u).toFixed(1) + "," + at(u).toFixed(1);
      if (end > 1) s += '<path d="' + d + (d ? "L" : "M") + X(end).toFixed(1) + "," + at(end).toFixed(1) + '" class="ds-line ds-curve"/>';
      labs += show(n ? 1 : ease((p - 3500) / 400), i ? txt(X(1) - 14, at(1) - 10, L[c.name], "ds-t ds-strong ds-halo") : txt(w, at(6) - 10, L[c.name], "ds-t ds-strong ds-halo", "end"));
      /* the best match: top of the curve, with a guide down to its university */
      var x = X(c.best), y = at(c.best), seen = n ? 1 : ease((p - 3400) / 500), side = i ? -1 : 1;
      s += show(seen, line(x, y, x, floor, "ds-guide") + '<circle cx="' + x + '" cy="' + y + '" r="7" class="ds-peak"/>');
      if (n === 0) {
        men += show(ease(p / 400) * (1 - ease((p - 3200) / 400)), person(X(end), at(end)));
        labs += show(seen, txt(x, y - 14, L.bestm, "ds-t ds-strong ds-halo", "middle"));
      } else if (n === 1) {
        var up = ease((p - 300) / 1100);
        men += show(ease((p - 200) / 300), person(x, floor + (y - floor) * up)); labs += show(ease((p - 1200) / 400), txt(x + 16 * side, y - 14, L.bestm, "ds-t ds-strong ds-halo", i ? "end" : "start"));
      } else {
        var pos = n === 2 ? c.best + (c.job - c.best) * go : c.job + (c.best - c.job) * go, y0 = at(c.job);
        men += person(X(pos), at(pos));
        if (n === 2) labs += show(ease((p - 1700) / 400), txt(x, y - 14, L.shut, "ds-t ds-halo", "middle")) + show(ease((p - 2600) / 400), txt(X(c.job), y0 - 37, L.first, "ds-t ds-strong ds-halo", "middle"));
        else {
          s += show(.8, line(X(c.job), y0, x, y0, "ds-guide")) + '<circle cx="' + X(c.job) + '" cy="' + y0 + '" r="5" class="ds-from"/>' + show(go > 0 ? 1 : 0, '<rect x="' + (x - 3.5) + '" y="' + at(pos) + '" width="7" height="' + (y0 - at(pos)) + '" class="df-trt"/>');
          labs += show(ease((p - 2500) / 500), txt(x, y0 + 17, c.dir + L[c.lab], "ds-t ds-strong ds-halo", "middle"));
        }
      }
    });
    svg.innerHTML = s + men + labs;
  }

  var tip = document.createElement("div"); tip.className = "df-tip"; tip.hidden = true; document.body.appendChild(tip);
  var stories = [].map.call(document.querySelectorAll(".ds"), function (root) {
    var plot = root.querySelector(".ds-plot"), svg = plot.querySelector("svg"), kind = plot.dataset.chart, steps = [].slice.call(root.querySelectorAll(".ds-step"));
    var title = root.querySelector(".ds-title"), note = root.querySelector(".ds-note"), key = root.querySelector(".df-legend"), heads = L[kind];
    var S = { n: -1, m: null, p: 0, q: 0, raf: 0 };
    function draw() {
      var w = svg.clientWidth, h = svg.clientHeight; if (!w || !h) return;
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      if (kind === "pay") pay(svg, w, h, S.m, S.p, S.q); else if (kind === "moves") moves(svg, w, h); else match(svg, w, h, S.n, S.p);
    }
    function fade(e, s) { if (e.textContent === s) return; e.textContent = s; if (S.m && !still.matches) e.animate([{ opacity: 0 }, { opacity: 1 }], 500); }
    function go(n) {
      if (n === S.n) return;
      S.n = n; root.dataset.state = n; tip.hidden = true;
      fade(title, heads[n][0]); fade(note, heads[n][1]); svg.setAttribute("aria-label", heads[n][0] + ". " + heads[n][1]);
      if (key) key.classList.toggle("ds-off", kind === "pay" ? n === 3 || n === 5 : n !== 2);
      steps.forEach(function (e, i) { e.classList.toggle("is-on", i === n); });
      if (kind === "moves") { S.m = S.m || []; return; }
      if (kind === "match") {
        cancelAnimationFrame(S.raf); S.m = []; S.p = still.matches ? TIME[n] : 0; draw();
        var t1 = performance.now();
        if (!still.matches) (function f(now) { S.p = Math.max(0, now - t1); draw(); if (S.p < TIME[n]) S.raf = requestAnimationFrame(f); })(t1);
        return;
      }
      var to = MIX[n], from = S.m; cancelAnimationFrame(S.raf);
      if (!from || still.matches) { S.m = to; S.p = S.q = PLAY; draw(); if (still.matches || (n !== 3 && n !== 5)) return; from = to; }
      /* the old chart fades out, the new one fades in, then the dots move */
      var t0 = performance.now(), end = n === 3 ? 700 + PLAY : n === 5 ? 2700 : 1700;
      (function f(now) {
        var e = Math.max(0, now - t0);
        S.m = to.map(function (v, i) { return from[i] + (v - from[i]) * (i === 4 ? ease((e - 700) / 1000) : v > from[i] ? ease((e - 300) / 500) : ease(e / 400)); });
        if (n === 3) S.p = Math.max(0, e - 700);
        if (n === 5) S.q = Math.max(0, e - 400);
        draw(); if (e < end) S.raf = requestAnimationFrame(f);
      })(t0);
    }
    /* the active step is the last one whose top has passed the trigger line */
    function sync() {
      var y = innerHeight * (innerWidth > 900 ? .62 : .86), n = 0;
      steps.forEach(function (e, i) { if (e.firstElementChild.getBoundingClientRect().top < y) n = i; });
      go(n);
    }
    svg.addEventListener("pointermove", function (e) {
      var s = e.target.getAttribute && e.target.getAttribute("data-tip"); tip.hidden = !s; if (!s) return;
      tip.textContent = s; tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = (e.clientY + 14) + "px";
    });
    svg.addEventListener("pointerleave", function () { tip.hidden = true; });
    sync(); draw();
    new ResizeObserver(draw).observe(plot);
    return sync;
  });
  var tick = false;
  function onScroll() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; stories.forEach(function (f) { f(); }); }); }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);
})();
