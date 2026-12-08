/* Zlatotisak i blindruk na koverti: 12 stilova inicijala, crtano preko modela koverte (js/koverte-model.js).
   Otisak je na preklopu (klasična, kvadratna, ravan preklop), a na kovertama na vađenje na sredini prednje strane.
   Za sada samo papirne koverte (pliš kasnije). Stilovi su po uzoru na naše fotografije gotovih koverti. */
(function () {
  const SER = `font-family="Cormorant Garamond, Georgia, serif"`;
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // P = boja ili url(#gradijent) kojom se crta otisak; svaki stil je centriran oko (0, 0), širine do ~80, visine do ~56
  const t = (x, y, s, atr, P) => `<text x="${x}" y="${y}" ${atr} fill="${P}">${s}</text>`;
  const pt = (d, P, w) => `<path d="${d}" fill="none" stroke="${P}" stroke-width="${w}"/>`;
  const par = (a, b, P, atr, dx, y) => t(-dx, y, a, atr + ` text-anchor="middle"`, P) + t(dx, y, b, atr + ` text-anchor="middle"`, P);   // dva slova simetrično oko sredine
  const LIST = "M0 0 Q3.6 -2.7 7.4 0 Q3.6 2.7 0 0Z";
  const crta = (y1, y2, P, w = .9) => `<line x1="0" y1="${y1}" x2="0" y2="${y2}" stroke="${P}" stroke-width="${w}"/>`;

  function venac(P) {   // dve grane lišća oko inicijala, otvorene na vrhu
    const R = 31, list = "M0 0 Q3.6 -2.7 7.4 0 Q3.6 2.7 0 0Z";
    let g = `<path d="M${(R * Math.cos(1.75)).toFixed(2)} ${(R * Math.sin(1.75)).toFixed(2)} A${R} ${R} 0 0 1 ${(R * Math.cos(3.9)).toFixed(2)} ${(R * Math.sin(3.9)).toFixed(2)}" fill="none" stroke="${P}" stroke-width=".7"/>`;
    for (let i = 0; i < 9; i++) {
      const a = 1.8 + i * .24, x = R * Math.cos(a), y = R * Math.sin(a), deg = a * 180 / Math.PI + 90;
      g += `<path d="${list}" fill="${P}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(deg + 28).toFixed(1)}) scale(${(1 - i * .035).toFixed(2)})"/>`;
      g += `<path d="${list}" fill="${P}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(deg - 28 + 180).toFixed(1)}) scale(${(.85 - i * .03).toFixed(2)})"/>`;
    }
    return g + `<g transform="scale(-1 1)">${g}</g>`;
  }

  const STILOVI = [
    { id: "klasicni", ime: "Klasični", opis: "M | A",
      f: (a, b, d, P) => t(-6, 12, a, `${SER} font-size="36" font-weight="500" text-anchor="end"`, P) + crta(-15, 15, P, .8) + t(6, 12, b, `${SER} font-size="36" font-weight="500"`, P) },
    { id: "kaligrafija", ime: "Kaligrafija", opis: "spojena slova",
      f: (a, b, d, P) => t(1, 11, a, `font-family="Pinyon Script, cursive" font-size="44" text-anchor="end"`, P) + t(-3, 17, b, `font-family="Pinyon Script, cursive" font-size="44"`, P) },
    { id: "isprepleteni", ime: "Isprepleteni", opis: "monogram",
      f: (a, b, d, P) => t(-8, 6, a, `font-family="Bodoni Moda, serif" font-size="40" text-anchor="middle"`, P) + t(10, 19, b, `font-family="Bodoni Moda, serif" font-size="40" text-anchor="middle"`, P) },
    { id: "kurziv", ime: "Kurziv", opis: "M & A",
      f: (a, b, d, P) => t(-9, 11, a, `${SER} font-style="italic" font-size="36" text-anchor="end"`, P) + t(0, 9, "&amp;", `${SER} font-style="italic" font-size="20" text-anchor="middle"`, P) + t(9, 11, b, `${SER} font-style="italic" font-size="36"`, P) },
    { id: "moderni", ime: "Moderni", opis: "M · A",
      f: (a, b, d, P) => t(-9, 9, a, `font-family="Jost, sans-serif" font-weight="300" font-size="26" text-anchor="end"`, P) + `<circle cx="0" cy="0" r="1.3" fill="${P}"/>` + t(9, 9, b, `font-family="Jost, sans-serif" font-weight="300" font-size="26"`, P) },
    { id: "uspravni", ime: "Uspravni", opis: "jedno slovo iznad drugog",
      f: (a, b, d, P) => t(0, -5, a, `${SER} font-size="27" font-weight="500" text-anchor="middle"`, P) + `<line x1="-10" y1="1" x2="10" y2="1" stroke="${P}" stroke-width=".6"/>` + t(0, 25, b, `${SER} font-size="27" font-weight="500" text-anchor="middle"`, P) },
    { id: "krug", ime: "U krugu", opis: "monogram u krugu",
      // svako slovo centrirano na svoju tačku, simetrično oko sredine kruga (M je šire od A, pa ne sme da vuče u stranu)
      f: (a, b, d, P) => `<circle r="27" fill="none" stroke="${P}" stroke-width=".9"/><circle r="24.5" fill="none" stroke="${P}" stroke-width=".4"/>` +
        t(-9.5, 7.3, a, `${SER} font-size="23" font-weight="500" text-anchor="middle"`, P) + t(9.5, 7.3, b, `${SER} font-size="23" font-weight="500" text-anchor="middle"`, P) },
    { id: "kvadrat", ime: "U kvadratu", opis: "dvostruki tanki okvir",
      f: (a, b, d, P) => `<rect x="-24" y="-24" width="48" height="48" fill="none" stroke="${P}" stroke-width=".8"/><rect x="-21.5" y="-21.5" width="43" height="43" fill="none" stroke="${P}" stroke-width=".35"/>` +
        par(a, b, P, `${SER} font-size="19" font-weight="500"`, 8.8, 6.6) },
    { id: "srce", ime: "U srcu", opis: "tanko srce",
      f: (a, b, d, P) => pt("M0 26C-30 6 -28 -22 -12 -22C-5 -22 -1 -17 0 -13C1 -17 5 -22 12 -22C28 -22 30 6 0 26Z", P, .8) +
        par(a, b, P, `${SER} font-style="italic" font-size="16"`, 7.4, 3.2) },
    { id: "venac", ime: "U vencu", opis: "lišće oko inicijala",
      f: (a, b, d, P) => venac(P) + t(-6, 7, a, `${SER} font-style="italic" font-size="24" text-anchor="end"`, P) + t(0, 5.5, "&amp;", `${SER} font-style="italic" font-size="13" text-anchor="middle"`, P) + t(6, 7, b, `${SER} font-style="italic" font-size="24"`, P) },
    { id: "grana", ime: "Sa grančicom", opis: "grančica ispod slova",
      f: (a, b, d, P) => { let g = pt("M-22 16Q0 21 22 16", P, .6);
        for (let i = 0; i < 7; i++) { const x = -18 + i * 6, y = 16 + 5 * (1 - (x / 22) ** 2) * .5, sk = (.8 - Math.abs(x) / 60).toFixed(2), r = x < 0 ? 180 : 0;
          g += `<path d="${LIST}" fill="${P}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r - 40}) scale(${sk})"/><path d="${LIST}" fill="${P}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r + 40}) scale(${sk})"/>`; }
        return g + t(-4, 6, a, `${SER} font-style="italic" font-size="27" text-anchor="end"`, P) + t(0, 3, "&amp;", `${SER} font-style="italic" font-size="12" text-anchor="middle"`, P) + t(4, 6, b, `${SER} font-style="italic" font-size="27"`, P); } },
    { id: "datum", ime: "Sa datumom", opis: "inicijali i datum",
      f: (a, b, d, P) => t(-5, 3, a, `${SER} font-size="30" font-weight="500" text-anchor="end"`, P) + crta(-18, 5, P, .7) + t(5, 3, b, `${SER} font-size="30" font-weight="500"`, P) +
        t(0, 20, esc(d || ""), `font-family="Jost, sans-serif" font-weight="400" font-size="6.6" letter-spacing="2.2" text-anchor="middle"`, P) }
  ];

  const FOLIJE = {
    zlato:  { ime: "Zlatna folija",  boja: "#c9a24f", st: ["#8f6a22", "#d8b765", "#fff0bd", "#c39a43", "#8a6420", "#e2c677"] },
    srebro: { ime: "Srebrna folija", boja: "#b9bcc1", st: ["#7f8388", "#c9ccd0", "#ffffff", "#a9adb2", "#74777c", "#d6d8db"] },
    rose:   { ime: "Rose gold",      boja: "#d39c88", st: ["#9a5f4f", "#d9a491", "#ffe4d8", "#c58773", "#8d5646", "#e2b3a2"] },
    crvena: { ime: "Crvena folija",  boja: "#b3262f", st: ["#6d0f15", "#b52731", "#f0767c", "#a11d26", "#650c12", "#c9444c"] }
  };
  const OBRADE = [
    ["bez", "Bez otiska"], ["zlato", "Zlatna"], ["srebro", "Srebrna"], ["rose", "Rose gold"], ["crvena", "Crvena"],
    ["blind", "Blindruk utisnut"], ["blindi", "Blindruk istisnut"]
  ];

  // mesto i veličina otiska u koordinatama modela (klasična: 2 px = 1 mm)
  // tačka je optičko središte preklopa (malo ispod polovine visine trougla), a otisak se centrira po svojoj stvarnoj širini i visini (centriraj)
  // [x, y, px po mm, najveća visina u mm]: klasična i 13 × 17 crtane su 2 px = 1 mm, kvadratne 15 × 15 su 260 px = 150 mm;
  // ravan preklop je dubok samo 34 mm, pa tamo otisak može biti visok najviše 24 mm
  const MESTO = { kl: [170, 94, 2, 99], kp: [130, 100, 260 / 150, 99], kr: [170, 34, 2, 24], kd: [130, 175, 2, 99], kv: [130, 138, 260 / 150, 99] };

  let br = 0;
  // vraća <g> sa otiskom; paperHex = boja papira, tex = id šare papira iz modela (za blindruk), sjaj = animiran odsjaj folije
  function grupa(o, paperHex, tex, sjaj = true) {
    const S = STILOVI.find(s => s.id === o.stil) || STILOVI[0];
    const a = esc((o.a || "M").slice(0, 1).toUpperCase()), b = esc((o.b || "A").slice(0, 1).toUpperCase());
    const crtez = P => S.f(a, b, o.d, P);
    const id = "ko" + (++br);
    if (o.obr === "blind" || o.obr === "blindi") {
      const svetla = window.KovModel ? KovModel.svetla(paperHex) : true, u = o.obr === "blind";
      const tam = `<g opacity="${svetla ? .34 : .55}">${crtez("#000")}</g>`, sv = `<g opacity="${svetla ? .75 : .22}">${crtez("#fff")}</g>`;
      const d = .65;
      return `<g transform="translate(${-d} ${-d})">${u ? tam : sv}</g><g transform="translate(${d} ${d})">${u ? sv : tam}</g>` +
        crtez(paperHex) + (tex ? `<g style="mix-blend-mode:overlay" opacity=".45">${crtez(`url(#${tex})`)}</g>` : "") +
        `<g opacity=".05">${crtez(u ? "#000" : "#fff")}</g>`;
    }
    const F = FOLIJE[o.obr] || FOLIJE.zlato, n = F.st.length;
    const stops = F.st.map((c, i) => `<stop offset="${(i / (n - 1)).toFixed(2)}" stop-color="${c}"/>`).join("");
    const anim = sjaj ? `<animateTransform attributeName="gradientTransform" type="translate" values="-34 -10;34 10;-34 -10" dur="7s" repeatCount="indefinite"/>` : "";
    return `<defs><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="-46" y1="-26" x2="46" y2="26" spreadMethod="reflect">${stops}${anim}</linearGradient>
      <filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx=".25" dy=".45" stdDeviation=".35" flood-color="#000" flood-opacity=".38"/></filter></defs>` +
      `<g filter="url(#${id}f)">${crtez(`url(#${id}g)`)}</g>` + (tex ? `<g style="mix-blend-mode:multiply" opacity=".12">${crtez(`url(#${tex})`)}</g>` : "");
  }

  // dodaje otisak u SVG koji vrati KovModel.svg(oblik, pogled, boja)
  function dodaj(svgStr, oblik, pogled, boja, o) {
    if (!o || o.obr === "bez" || (boja.g.plis && o.obr === "blindi") || !MESTO[oblik]) return svgStr;   // pliš: zlatotisak i blindruk utisnut, istisnut ne
    if (pogled === "o" && oblik !== "kd" && oblik !== "kv") return svgStr;   // otvoren preklop: otisak je sa spoljne strane
    const m = svgStr.match(/id="(km\d+t)"/), [x, y, k, maxH] = MESTO[oblik], v = o.vel || 30;
    return svgStr.replace(/<\/svg>\s*$/, `<g transform="translate(${x} ${y})"><g class="ko-c" data-w="${v * k}" data-h="${Math.min(v, maxH) * k}">${grupa(o, boja.hex, m && m[1])}</g></g></svg>`);
  }

  // mala pločica za izbor stila: otisak na boji papira
  function plocica(stil, o, boja) {
    const obr = o.obr === "bez" ? "zlato" : o.obr;
    return `<svg viewBox="-46 -32 92 64" aria-hidden="true"><rect x="-46" y="-32" width="92" height="64" fill="${boja.hex}"/>
      <g><g class="ko-c" data-w="78" data-h="50">${grupa({ ...o, stil, obr }, boja.hex, null, false)}</g></g></svg>`;
  }

  // posle ubacivanja u stranu: pomera svaki otisak tako da mu je sredina tačno na zadatoj tački
  // (slova različite širine, npr. M i A, inače vuku otisak u stranu)
  function centriraj(root) {
    (root || document).querySelectorAll(".ko-c").forEach(g => {
      g.removeAttribute("transform");
      const b = g.getBBox();
      if (!b.width) return;
      const s = Math.min(+g.dataset.w / b.width, +g.dataset.h / b.height);   // ceo otisak staje u kvadrat izabrane veličine
      g.setAttribute("transform", `scale(${s.toFixed(4)}) translate(${(-(b.x + b.width / 2)).toFixed(2)} ${(-(b.y + b.height / 2)).toFixed(2)})`);
    });
  }

  window.KovOtisak = { STILOVI, FOLIJE, OBRADE, dodaj, plocica, centriraj };
})();
