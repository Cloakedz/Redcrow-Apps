// Redcrow: builds one section per app from apps.json (edit that file, not this one).
(() => {
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const V = "7";   // bump this when a picture changes, so browsers load the new one
  const NS = "http://www.w3.org/2000/svg";
  const svg = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const RELIC_D = "M640 9844 c-84 -13 -99 -23 -129 -83 -29 -57 -62 -91 -131 -135 -70 -44 -65 85 -65 -1821 0 -1913 -5 -1778 70 -1840 25 -20 56 -58 70 -84 25 -49 45 -69 154 -149 102 -75 113 -81 166 -92 32 -6 712 -11 1932 -12 1882 -3 1882 -3 1910 -24 38 -27 73 -99 73 -149 0 -96 -9 -106 -648 -745 -328 -328 -609 -610 -623 -626 -14 -16 -55 -57 -91 -91 -112 -106 -151 -167 -184 -285 l-29 -103 0 -330 c0 -347 14 -476 63 -570 23 -46 232 -277 322 -359 19 -17 51 -49 70 -71 19 -22 53 -56 74 -75 22 -19 56 -53 75 -74 20 -22 54 -56 75 -75 22 -20 58 -56 80 -81 23 -24 56 -58 75 -75 19 -16 62 -57 95 -91 34 -34 78 -73 99 -88 94 -68 111 -199 34 -274 -80 -77 36 -71 -1431 -72 l-1308 -2 -39 27 c-72 47 -118 96 -128 134 -6 22 -10 651 -10 1631 -1 1736 2 1666 -55 1719 -46 43 -112 54 -367 58 -190 4 -253 2 -323 -11 -48 -9 -91 -14 -97 -11 -5 4 -25 1 -43 -5 -65 -21 -61 127 -61 -2125 0 -2336 -9 -2114 88 -2172 50 -30 131 -109 169 -165 33 -49 -35 -48 2412 -48 2470 0 2373 -2 2401 47 15 27 77 85 123 115 35 23 50 46 101 150 76 159 74 146 72 408 -2 213 -3 229 -27 295 -14 39 -41 115 -60 170 -32 93 -38 104 -102 166 -37 37 -83 84 -102 105 -20 22 -51 53 -70 70 -19 17 -53 51 -75 75 -22 24 -56 58 -75 75 -19 16 -51 48 -70 70 -19 21 -53 55 -75 75 -22 19 -54 51 -70 70 -17 18 -51 52 -75 74 -25 22 -59 56 -76 75 -17 19 -50 53 -75 75 -24 22 -60 58 -80 80 -19 22 -53 56 -75 75 -21 20 -57 56 -80 80 -23 25 -56 59 -75 75 -19 17 -50 48 -70 70 -20 22 -56 58 -80 81 -278 259 -258 328 220 789 58 55 123 120 145 144 23 24 57 58 76 75 18 17 52 51 75 75 22 25 51 54 65 65 14 12 79 77 146 146 67 69 130 133 140 143 314 304 858 857 873 885 10 20 42 93 71 162 l53 125 -1 276 -1 276 -60 120 c-80 160 -187 268 -291 296 -135 36 -171 37 -2249 37 l-2064 0 -42 24 c-38 23 -107 101 -133 152 -7 14 -11 328 -13 993 l-2 972 39 56 c54 79 89 111 133 123 64 17 7334 13 7375 -4 36 -15 121 -112 142 -163 20 -48 20 -7159 0 -7207 -14 -34 -91 -96 -147 -120 -54 -22 -415 -14 -537 13 -112 25 -96 13 -273 189 -1527 1515 -1629 1621 -1629 1693 0 30 88 159 140 204 19 16 53 50 77 75 23 25 51 54 62 65 11 11 47 47 80 80 33 33 70 69 81 80 11 11 47 47 80 80 33 33 70 69 82 80 13 11 43 42 68 69 25 26 206 211 402 410 341 345 437 443 592 608 61 65 75 87 119 193 79 193 74 89 70 1388 l-4 1167 -58 112 c-46 87 -73 126 -127 180 -87 87 -120 102 -274 128 -126 20 -127 20 -2785 17 -1958 -3 -2677 -7 -2723 -15 -160 -30 -166 -46 -170 -427 -4 -395 11 -468 110 -511 41 -18 130 -19 2483 -24 2729 -6 2472 2 2511 -77 25 -49 30 -1482 6 -1562 -11 -35 -41 -71 -155 -187 -78 -78 -308 -312 -512 -518 -203 -207 -536 -545 -740 -750 -379 -384 -493 -505 -513 -543 -26 -47 -63 -213 -69 -303 -7 -112 37 -315 83 -380 70 -100 289 -329 613 -640 94 -91 391 -385 659 -654 268 -269 503 -504 522 -522 19 -18 155 -152 302 -299 244 -241 274 -268 341 -300 50 -24 78 -44 91 -66 39 -66 8 -64 874 -67 908 -3 874 -6 949 73 29 30 57 55 63 55 6 0 35 22 63 48 29 27 67 57 84 68 22 12 39 33 50 64 27 69 28 8833 1 8892 -13 30 -28 43 -70 61 -61 27 -77 43 -99 101 -12 30 -26 46 -55 61 -39 20 -60 20 -4529 21 -2470 1 -4501 0 -4515 -2z";

  // crow: if the picture is missing, the glowing word stands in
  const crowImg = $("#crowImg");
  const noCrow = () => crowImg.parentElement.classList.add("noimg");
  crowImg.addEventListener("error", noCrow);
  if (crowImg.complete && !crowImg.naturalWidth) noCrow();

  function art(a) {
    // Dec 3 2026: Relic and Flatline show their new icons (the update list still names their old drawn animations)
    if (a.anim === "relic" || a.anim === "fl") a = Object.assign({}, a, { anim: "plain" });
    const box = el("div", "art a-" + (a.anim || "plain"));
    const img = () => { const i = el("img"); i.src = a.icon + "?v=" + V; i.alt = a.name + " logo"; i.loading = "lazy"; return i; };
    if (a.anim === "relic") {
      const s = svg("svg", { viewBox: "0 0 1024 1024", role: "img", "aria-label": "Relic logo" });
      const g = svg("g", { transform: "translate(0,1024) scale(0.1,-0.1)" });
      g.append(svg("path", { d: RELIC_D, pathLength: "1000", "fill-rule": "evenodd" }));
      s.append(g); box.append(s);
    } else if (a.anim === "fl") {
      const s = svg("svg", { viewBox: "0 0 256 256", role: "img", "aria-label": "Flatline logo" });
      s.append(svg("rect", { class: "frame", x: "8", y: "8", width: "240", height: "240", rx: "52" }));
      const pts = "34,133 96,133 118,64 149,172 168,133 222,133";
      s.append(svg("polyline", { class: "base", points: pts }), svg("polyline", { class: "pulse", points: pts, pathLength: "1000" }));
      box.append(s);
    } else if (a.anim === "ai") {
      for (const g of ["g1", "g2", "g3"]) { const i = img(); i.className = "ghost " + g; i.alt = ""; box.append(i); }
      box.append(img());
    } else if (a.anim === "bw" || a.anim === "dusk") {
      box.append(img());
      const r = img(); r.className = "roll"; r.alt = "";
      if (a.anim === "dusk") r.src = "img/dusk-moon.png?v=" + V;   // only the moon lights up, not the cross
      box.append(r);
    } else box.append(img());
    return box;
  }

  function section(a) {
    const s = el("section", "app"); s.id = a.id;
    const c = el("div", "copy");
    const isSym = !/[A-Za-z]/.test(a.name);
    c.append(el("h2", "name" + (isSym ? " sym" : ""), a.name));
    c.append(el("div", "ver", "Version " + a.version + (a.date ? " · " + new Date(a.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "")));
    c.append(el("p", "blurb", a.blurb));
    if (a.notes && a.notes.length) { const ul = el("ul", "notes"); a.notes.forEach((n) => ul.append(el("li", null, n))); c.append(ul); }
    const dl = el("a", "dl"); dl.href = "dl/" + encodeURIComponent(a.file); dl.setAttribute("download", "");
    dl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>';
    dl.append("Download " + a.name, el("small", null, "for Windows"));
    c.append(dl);
    s.append(art(a), c);
    return s;
  }

  fetch("apps.json", { cache: "no-store" }).then((r) => r.json()).then((data) => {
    const list = (data.apps || []).filter((a) => !a.hidden);
    const main = $("#apps"), nav = $("#jump");
    for (const a of list) {
      main.append(section(a));
      const l = el("a", /[A-Za-z]/.test(a.name) ? null : "sym", a.name); l.href = "#" + a.id; nav.append(l);
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2 });
    document.querySelectorAll(".app").forEach((s) => io.observe(s));
  });
})();
