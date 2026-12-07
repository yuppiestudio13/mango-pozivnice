/* Model koverte: oblici, boje papira i crtanje koverte u izabranoj boji (SVG).
   Koriste ga koverte.html (prikaz) i editor.html (izbor boje u porudžbini).
   Boje Dalí Bordeaux i Artelibris Verde su uzete sa naših fotografija uzoraka,
   ostale sa fotografija proizvođača i prodavca, pa su na ekranu približne. */
(function () {
  const TEX = {
    filc: { src: "slike/koverte/filc-tekstura.jpg?v=1", w: 240, h: 85 },
    art: { src: "slike/koverte/artelibris-tekstura.jpg?v=1", w: 412, h: 262 },
    plis: { src: "slike/koverte/plis-tekstura.jpg?v=1", w: 360, h: 280 }
  };

  // [naziv za kupca, hex, (šifra kod dobavljača)]
  // Pliš: boje sa naše fotografije palete dobavljača (Ecume 24 nemamo); tamne su posvetljene jer ih je blic „pojeo”,
  // a Ocean 50 i Forest 125 su uzete sa naših fotografija gotovih plišanih koverti.
  const GRUPE = [
    { id: "dali", papir: "Dalí", opis: "filcana, hrapava površina · 200 g", tex: "filc", boje: [
      ["Bordo", "#80343d"], ["Crvena", "#aa2e3d"], ["Teget", "#30374f"], ["Crna", "#2f2c2b"],
      ["Ledeno siva", "#d6d7db"], ["Krem", "#f6f0d8"], ["Bela", "#f3f3f5"]] },
    { id: "art", papir: "Artelibris", opis: "fina platnena tekstura · 120 g", tex: "art", boje: [
      ["Tamnozelena", "#2a5a44"]] },
    { id: "ee", papir: "Fabriano Elle Erre", opis: "blago teksturisan karton · 220 g", tex: "filc", boje: [
      ["Bela", "#ececec"], ["Inje", "#e9e9e9"], ["Slonovača", "#dfd3c9"], ["Krem", "#decbb4"],
      ["Svetlo žuta", "#eeda80"], ["Limun žuta", "#eedb43"], ["Žuta", "#f0dc06"], ["Oker", "#e5a72b"],
      ["Narandžasto-žuta", "#e3951c"], ["Narandžasta", "#de8030"], ["Pečena zemlja", "#bf6c0d"], ["Braon", "#8c641a"],
      ["Svetlo roze", "#e3c1d1"], ["Roze", "#d992b5"], ["Crvena", "#d74854"], ["Trešnja", "#ce2e36"],
      ["Ljubičasta", "#91649c"], ["Svetloplava", "#aacfe2"], ["Nebo plava", "#3db1d8"], ["Azurna", "#019dd4"],
      ["Plava", "#275ca0"], ["Grašak zelena", "#9dbc5d"], ["Zelena", "#7aaf43"], ["Maslinasta", "#63702c"],
      ["Biserno siva", "#d1d8dc"], ["Svetlo siva", "#b0afab"], ["Gvozdeno siva", "#586068"], ["Crna", "#2d2d2d"]] },
    { id: "plis", papir: "Pliš", opis: "somotska, meka površina · samo klasična 13 × 17 cm, 120 din", tex: "plis", plis: true, boje: [
      ["Bela", "#fffce9", "Fidji 115"], ["Krem bela", "#f8efe3", "Neige 08"], ["Vanila", "#fee8bc", "Mangue 43"], ["Lan", "#d6c5a3", "Asperge 34"],
      ["Breskva", "#efc594", "Coquillage 23"], ["Puder roze", "#fcd5c4", "Azalée 72"], ["Stara roze", "#ce8767", "Pink 31"], ["Koral", "#e9674e", "Corail 47"],
      ["Lila", "#bb9db5", "Mauve 53"], ["Ljubičasta", "#582d71", "Pervenche 55"], ["Malina", "#a01c36", "Fushia 51"], ["Crvena", "#c21d22", "Pivoine 48"],
      ["Tamnocrvena", "#9c1a1d", "Tomate 16"], ["Cigla crvena", "#ad2e1c", "Chine 10"], ["Šljiva", "#6e1519", "Prune 49"], ["Bordo", "#5a1219", "Bordeaux"],
      ["Limun žuta", "#fcd61c", "Lemon 161"], ["Šafran", "#e5af48", "Safran 39"], ["Pesak", "#dbb068", "Dune 02"], ["Narandžasta", "#ef5a14", "Orange 163"],
      ["Karamel", "#ab692a", "Antilope 06"], ["Konjak", "#ab5116", "Chamois 04"], ["Rđa", "#86301a", "Rouille 05"], ["Tamnobraon", "#572113", "Moka 15"],
      ["Bež", "#bda588", "Platine 27"], ["Lešnik", "#a6865d", "Uranus 154"], ["Sivobež", "#88785c", "Taupe 09"], ["Golublje siva", "#a29080", "Nuage 41"],
      ["Antracit", "#5f5a55", "Anthracite 35"], ["Crna", "#262426", "Charbon 14"], ["Nebo plava", "#70b8e2", "Bora Bora 159"], ["Lavanda plava", "#7d9ccf", "160"],
      ["Plavosiva", "#76858f", "Aquarius 12"], ["Grafit", "#43505f", "Polaire 20"], ["Kraljevsko plava", "#163596", "Ocean 50"], ["Indigo", "#1a1f78", "Iris 127"],
      ["Teget", "#1e1e41", "Navy 151"], ["Tamni teget", "#272c4b", "Marine 13"], ["Maslinasta", "#b4a062", "Toundra 90"], ["Avokado", "#506c49", "Avocat 11"],
      ["Smaragdno zelena", "#2e6a48", "Forest 125"]] }
  ];

  const OBLICI = {
    kl: { ime: "Klasična 13 × 17 cm", kratko: "Klasična 13 × 17", opis: "dugačak šiljat preklop sa zaobljenim vrhom" },
    kp: { ime: "Kvadratna 15 × 15 cm", kratko: "Kvadratna 15 × 15", opis: "veliki šiljat preklop sa zaobljenim vrhom" },
    kv: { ime: "Kvadratna 15 × 15 cm, na vađenje", kratko: "Na vađenje 15 × 15", opis: "džep bez preklopa, polukružni izrez za prst" },
    kr: { ime: "13 × 17 cm, ravan preklop", kratko: "Ravan preklop 13 × 17", opis: "uzak preklop sa kosim stranama, moderan izgled" },
    kd: { ime: "13 × 17 cm, na vađenje", kratko: "Na vađenje 13 × 17", opis: "džep bez preklopa, polukružni izrez za prst" },
    dz: { ime: "Koverta-džep 10,7 × 19,7 cm", kratko: "Džep 10,7 × 19,7", opis: "za pozivnicu 10 × 19, šiljat preklop se uvlači u džep" }
  };
  // koja koverta iz cenovnika ima koji oblik
  const IZ_CENOVNIKA = { kov13: "kl", kov13r: "kr", kov13d: "kd", kov15: "kp", kov15v: "kv", kovdz: "dz", kovplis: "kl" };
  // plišana koverta bira samo pliš, obične sve ostale papire
  const grupeZa = kov => GRUPE.filter(g => !!g.plis === (kov === "kovplis"));

  const naziv = (g, b) => `${b[0]} (${g.papir}, ${b[2] || g.opis.split("· ")[1]})`;
  const sve = [];
  GRUPE.forEach(g => g.boje.forEach(b => sve.push({ g, ime: b[0], hex: b[1], naziv: naziv(g, b) })));
  const nadji = n => sve.find(x => x.naziv === n) || null;
  const svetla = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return .299 * r + .587 * g + .114 * b > 150; };

  let br = 0;
  // oblik: kl | kp | kv | kr | kd | dz;  pogled: "z" (zatvorena) | "o" (otvorena, sa pozivnicom)
  function svg(oblik, pogled, boja, opts = {}) {
    const id = "km" + (++br), t = TEX[boja.g.tex], c = boja.hex, imeO = OBLICI[oblik].ime;
    const tx = svetla(c) ? "#6b5d52" : c;
    const T = `fill="url(#${id}t)" style="mix-blend-mode:overlay" opacity=".45"`;
    const papir = d => `<path d="${d}" fill="${c}"/><path d="${d}" ${T}/>`;
    const senka = d => `<g filter="url(#${id}s)"><path d="${d}" fill="${c}"/></g>`;
    const ivica = d => `<g filter="url(#${id}i)"><path d="${d}" fill="${c}"/></g>`;
    const svetlo = d => `<path d="${d}" fill="url(#${id}l)"/>`;
    const rect = (w, h) => `M3 0 H${w - 3} Q${w} 0 ${w} 3 V${h - 3} Q${w} ${h} ${w - 3} ${h} H3 Q0 ${h} 0 ${h - 3} V3 Q0 0 3 0 Z`;
    const linije = (d, sa) => (sa ? `<path d="${d} Z" fill="#000" opacity=".035"/>` : "") +
      `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.2" transform="translate(0 1)"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/>`;
    const poz = (x, y, w, h, cx, y0) => `<g filter="url(#${id}i)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#fbf8f2"/>
      <text x="${cx}" y="${y0}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="10.5" letter-spacing="3" fill="#8d7f72">POZIVNICA ZA VENČANJE</text>
      <text x="${cx}" y="${y0 + 32}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="25" fill="${tx}">Jelena &amp; Marko</text>
      <text x="${cx}" y="${y0 + 52}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="10.5" letter-spacing="2" fill="#8d7f72">20 · 06 · 2027</text></g>`;
    let vb, body;
    if (oblik === "kl" || oblik === "kp" || oblik === "kr") {
      const kr = oblik === "kr"; if (kr) oblik = "kl";
      const W = oblik === "kl" ? 340 : 260, H = 260, m = W / 2;
      const kx = oblik === "kl" ? 33 : 23, ky = oblik === "kl" ? 146 : 156, vy = oblik === "kl" ? 181 : 190;
      let FL = `M0 0 L${W} 0 L${m + kx} ${ky} Q${m} ${vy} ${m - kx} ${ky} Z`;
      let FLO = `M0 0 L${W} 0 L${m + kx} ${-ky} Q${m} ${-vy} ${m - kx} ${-ky} Z`;
      if (kr) {   // ravan preklop: trapez dubine 34 mm (68 px), kose strane, blago zaobljeni uglovi
        FL = "M0 0 L340 0 L297 65 Q295 68 291 68 L49 68 Q45 68 43 65 Z";
        FLO = "M0 0 L340 0 L297 -65 Q295 -68 291 -68 L49 -68 Q45 -68 43 -65 Z";
      }
      const ay = oblik === "kl" ? 128 : 138;
      const SEAM = `M4 256 L${m} ${ay} L${W - 4} 256`;
      if (pogled === "z") {
        vb = `-14 -14 ${W + 28} ${H + 34}`;
        body = senka(rect(W, H)) + `<path d="${rect(W, H)}" ${T}/>` + linije(SEAM, true) +
          ivica(FL) + `<path d="${FL}" ${T}/>` + svetlo(FL) + `<path d="M2 1 L${W - 2} 1" stroke="#000" stroke-opacity=".12"/>`;
      } else {
        const FR = `M0 0 L${m - 20} ${oblik === "kl" ? 112 : 104} Q${m} ${oblik === "kl" ? 127 : 116} ${m + 20} ${oblik === "kl" ? 112 : 104} L${W} 0 L${W} ${H} L0 ${H} Z`;
        vb = kr ? "-14 -110 368 404" : `-14 ${-vy - 14} ${W + 28} ${H + vy + 34}`;
        body = `<g filter="url(#${id}s)"><path d="${FLO}" fill="${c}"/><path d="${rect(W, H)}" fill="${c}"/></g>` +
          `<path d="${FLO}" ${T}/><path d="${rect(W, H)}" ${T}/><path d="${FLO}" fill="#000" opacity=".10"/><path d="${rect(W, H)}" fill="#000" opacity=".22"/>` +
          `<path d="M2 0 L${W - 2} 0" stroke="#000" stroke-opacity=".25"/>` +
          poz(oblik === "kl" ? 18 : 12, kr ? -38 : -70, W - (oblik === "kl" ? 36 : 24), kr ? 290 : 320, m, kr ? -2 : -34) +
          ivica(FR) + `<path d="${FR}" ${T}/>` + svetlo(FR) +
          `<path d="M4 256 L${m} ${oblik === "kl" ? 127 : 117} L${W - 4} 256" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/>`;
      }
    } else if (oblik === "kd") {   // džep 13 × 17 uspravno (2 px = 1 mm), otvor na kraćoj strani, izrez ⌀ 30 mm
      const SQ = "M0 0 L100 0 A30 30 0 0 0 160 0 L260 0 L260 340 L0 340 Z";
      const ivic = `<path d="M1 .8 L100 .8 M160 .8 L259 .8" stroke="#000" stroke-opacity=".18"/>`;
      if (pogled === "z") { vb = "-14 -14 288 374"; body = senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
      else { vb = "-14 -130 288 484"; body = poz(5, -116, 250, 330, 130, -80) + senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
    } else if (oblik === "dz") {   // koverta-džep 10,7 × 19,7 (1,6 px = 1 mm): preklop 121 mm, džep 78 mm, izrez ⌀ 30 mm
      const W = 171, H = 315, m = W / 2, dy = H - 125;
      const TL = rect(W, H);
      const FL = `M0 0 L${W} 0 L${m + 11} 182 Q${m} 196 ${m - 11} 182 Z`;
      const FLO = `M0 0 L${W} 0 L${m + 11} -182 Q${m} -196 ${m - 11} -182 Z`;
      const DZ = `M0 ${dy} L${m - 24} ${dy} A24 24 0 0 0 ${m + 24} ${dy} L${W} ${dy} L${W} ${H - 3} Q${W} ${H} ${W - 3} ${H} L3 ${H} Q0 ${H} 0 ${H - 3} Z`;
      const ivic = `<path d="M1 ${dy + .8} L${m - 24} ${dy + .8} M${m + 24} ${dy + .8} L${W - 1} ${dy + .8}" stroke="#000" stroke-opacity=".18"/>`;
      if (pogled === "z") {
        vb = `-40 -14 ${W + 80} ${H + 34}`;
        body = senka(TL) + `<path d="${TL}" ${T}/>` + ivica(FL) + `<path d="${FL}" ${T}/>` + svetlo(FL) +
          ivica(DZ) + `<path d="${DZ}" ${T}/>` + svetlo(DZ) + ivic;
      } else {
        const ser = `font-family="Cormorant Garamond, Georgia, serif"`;
        vb = `-70 -210 ${W + 140} ${H + 230}`;
        body = `<g filter="url(#${id}s)"><path d="${FLO}" fill="${c}"/><path d="${TL}" fill="${c}"/></g>` +
          `<path d="${FLO}" ${T}/><path d="${TL}" ${T}/><path d="${FLO}" fill="#000" opacity=".10"/><path d="${TL}" fill="#000" opacity=".22"/>` +
          `<path d="M2 0 L${W - 2} 0" stroke="#000" stroke-opacity=".25"/>` +
          `<g filter="url(#${id}i)"><rect x="5.5" y="-70" width="160" height="304" rx="2" fill="#fbf8f2"/>
          <text x="${m}" y="-34" text-anchor="middle" ${ser} font-size="8" letter-spacing="2.4" fill="#8d7f72">POZIVNICA ZA VENČANJE</text>
          <text x="${m}" y="0" text-anchor="middle" ${ser} font-style="italic" font-size="22" fill="${tx}">Jelena</text>
          <text x="${m}" y="24" text-anchor="middle" ${ser} font-style="italic" font-size="22" fill="${tx}">&amp; Marko</text>
          <text x="${m}" y="46" text-anchor="middle" ${ser} font-size="8.5" letter-spacing="2" fill="#8d7f72">20 · 06 · 2027</text></g>` +
          ivica(DZ) + `<path d="${DZ}" ${T}/>` + svetlo(DZ) + ivic;
      }
    } else {
      const SQ = "M0 0 L108 0 A22 22 0 0 0 152 0 L260 0 L260 260 L0 260 Z";
      const ivic = `<path d="M1 .8 L108 .8 M152 .8 L259 .8" stroke="#000" stroke-opacity=".18"/>`;
      if (pogled === "z") { vb = "-14 -14 288 294"; body = senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
      else { vb = "-14 -110 288 390"; body = poz(10, -96, 240, 240, 130, -62) + senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
    }
    return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${imeO}, ${boja.naziv}"${opts.cls ? ` class="${opts.cls}"` : ""}>
      <defs>
        <pattern id="${id}t" patternUnits="userSpaceOnUse" width="${t.w}" height="${t.h}"><image href="${t.src}" width="${t.w}" height="${t.h}" preserveAspectRatio="none"/></pattern>
        <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
        <filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#3a2a22" flood-opacity=".22"/></filter>
        <filter id="${id}i" x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".32"/></filter>
      </defs>${body}</svg>`;
  }

  // kružići boja po grupama; izabrani = naziv boje (ili null)
  function kruzici(izabrani, grupe = GRUPE) {
    return grupe.map(g => `<div class="km-grupa"><div class="km-gl"><b>${g.papir}</b> ${g.opis}</div><div class="km-boje">` +
      g.boje.map(b => { const n = naziv(g, b); return `<button type="button" class="km-b${n === izabrani ? " on" : ""}" data-km="${n}" title="${b[0]}${b[2] ? " · " + b[2] : ""}" aria-label="${n}" aria-pressed="${n === izabrani}" style="--b:${b[1]};background-image:url(${TEX[g.tex].src})"></button>`; }).join("") +
      `</div></div>`).join("");
  }

  window.KovModel = { GRUPE, OBLICI, IZ_CENOVNIKA, grupeZa, sve, nadji, svg, kruzici, svetla };
})();
