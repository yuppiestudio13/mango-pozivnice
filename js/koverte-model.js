/* Model koverte: oblici, boje papira i crtanje koverte u izabranoj boji (SVG).
   Koriste ga koverte.html (prikaz) i editor.html (izbor boje u porudžbini).
   Boje Dalí Bordeaux, 15 Stardream, svih 7 Artelibris, 3 Flora i 6 Plike papira su uzete sa naših fotografija uzoraka,
   ostale sa fotografija proizvođača i prodavca, pa su na ekranu približne. */
(function () {
  const TEX = {
    filc: { src: "slike/koverte/filc-tekstura.jpg?v=1", w: 240, h: 85 },
    art: { src: "slike/koverte/artelibris-tekstura.jpg?v=1", w: 412, h: 262 },
    plis: { src: "slike/koverte/plis-tekstura.jpg?v=1", w: 360, h: 280 },
    flora: { src: "slike/koverte/flora-tekstura.jpg?v=2", w: 360, h: 360 },
    biser: { src: "slike/koverte/biser-tekstura.jpg?v=2", w: 360, h: 360 }
  };

  // [naziv za kupca, hex, tačan papir kod dobavljača (samo za admin)]
  // Pliš: boje sa naše fotografije palete dobavljača (Ecume 24 nemamo); tamne su posvetljene jer ih je blic „pojeo”,
  // a Ocean 50 i Forest 125 su uzete sa naših fotografija gotovih plišanih koverti.
  const GRUPE = [
    { id: "dali", papir: "Filcani", stari: "Dalí", opis: "hrapava, filcana površina · 200 g", tex: "filc", boje: [
      ["Bordo", "#80343d", "Dalí Bordeaux No 12"], ["Crvena", "#aa2e3d", "Dalí Rosso"], ["Teget", "#30374f", "Dalí Blumarino"], ["Crna", "#2f2c2b", "Dalí Nero"],
      ["Ledeno siva", "#d6d7db", "Dalí Ghiaccio"], ["Krem", "#f6f0d8", "Dalí Camoscio"], ["Bela", "#f3f3f5", "Dalí Candido"]] },
    { id: "sd", papir: "Sedefasti", stari: "Stardream", opis: "biserni sjaj · 120 g", tex: "biser", sjaj: true, boje: [
      ["Biserno bela", "#f1efea", "Stardream Crystal No 88"], ["Topla bela", "#e8e1d1", "Stardream Quartz No 91"], ["Šampanj", "#e2d5b9", "Stardream Opal No 92"],
      ["Breskva", "#f0d3b8", "Stardream Coral No 102"], ["Puder roze", "#eab3b6", "Stardream Rose Quartz No 103"], ["Ciklama", "#b3416a", "Stardream Azalea No 106"],
      ["Lavanda", "#9a89c2", "Stardream Amethyst No 104"], ["Plava", "#8199cf", "Stardream Vista No 112"], ["Tamnoplava", "#2f4659", "Stardream Lapislazuli No 114"],
      ["Zelena", "#74903e", "Stardream Fairway No 111"], ["Zlatna", "#c99a3a", "Stardream Gold No 95"], ["Antik zlatna", "#8f6d2b", "Stardream Antique Gold No 100"],
      ["Bronzana", "#4c3726", "Stardream Bronze No 101"], ["Srebrna", "#b0aeab", "Stardream Silver No 108"], ["Grafit", "#3a3a3f", "Stardream Onyx No 116"]] },
    { id: "art", papir: "Platneni", stari: "Artelibris", opis: "fina tekstura platna · 120 g", tex: "art", boje: [
      ["Bela", "#efe9dc", "Artelibris Bianco No 67"], ["Crvena", "#a81c24", "Artelibris Rosso No 69"], ["Tamnocrvena", "#7d1220", "Artelibris Fragola No 70"],
      ["Braon", "#44311f", "Artelibris Caffè No 75"], ["Dimno siva", "#5a585c", "Artelibris Fumo No 76"], ["Crna", "#2b2926", "Artelibris Nero No 77"],
      ["Tamnozelena", "#2a5a44", "Artelibris Verde No 72"]] },
    { id: "flora", papir: "Prirodni sa vlaknima", stari: "Flora", opis: "vidljiva biljna vlakna · 130 g", tex: "flora", boje: [
      ["Prirodno siva", "#dcd8cc", "Flora Anice No 51"], ["Slonovača", "#dfd2b2", "Flora Avorio No 53"], ["Kraft bež", "#bca97c", "Flora Tabacco No 54"]] },
    { id: "plike", papir: "Baršunasti", stari: "Plike", opis: "meka, gumirana površina · 140 g", tex: null, boje: [
      ["Braon", "#3b2d26", "Plike Brown No 127"], ["Crvena", "#a8121f", "Plike Red No 120"], ["Bordo", "#6c1520", "Plike Bordeaux No 121"],
      ["Teget", "#2a2742", "Plike Blue No 124"], ["Tamnozelena", "#1b4639", "Plike Green No 123"], ["Crna", "#1c1c1c", "Plike Black No 130"]] },
    { id: "ee", papir: "Karton u boji", stari: "Fabriano Elle Erre", opis: "blago teksturisan · 220 g", tex: "filc", boje: [
      ["Bela", "#ececec", "Fabriano Elle Erre Bianco"], ["Inje", "#e9e9e9", "Fabriano Elle Erre Brina"], ["Slonovača", "#dfd3c9", "Fabriano Elle Erre Avorio"], ["Krem", "#decbb4", "Fabriano Elle Erre Panna"],
      ["Svetlo žuta", "#eeda80", "Fabriano Elle Erre Onice"], ["Limun žuta", "#eedb43", "Fabriano Elle Erre Cedro"], ["Žuta", "#f0dc06", "Fabriano Elle Erre Giallo"], ["Oker", "#e5a72b", "Fabriano Elle Erre Avana"],
      ["Narandžasto-žuta", "#e3951c", "Fabriano Elle Erre Aragosta"], ["Narandžasta", "#de8030", "Fabriano Elle Erre Arancio"], ["Pečena zemlja", "#bf6c0d", "Fabriano Elle Erre Terra bruciata"], ["Braon", "#8c641a", "Fabriano Elle Erre Marrone"],
      ["Svetlo roze", "#e3c1d1", "Fabriano Elle Erre Rosa"], ["Roze", "#d992b5", "Fabriano Elle Erre Fucsia"], ["Crvena", "#d74854", "Fabriano Elle Erre Rosso"], ["Trešnja", "#ce2e36", "Fabriano Elle Erre Ciliegia"],
      ["Ljubičasta", "#91649c", "Fabriano Elle Erre Viola"], ["Svetloplava", "#aacfe2", "Fabriano Elle Erre Celeste"], ["Nebo plava", "#3db1d8", "Fabriano Elle Erre Cielo"], ["Azurna", "#019dd4", "Fabriano Elle Erre Azzurro"],
      ["Plava", "#275ca0", "Fabriano Elle Erre Bleu"], ["Grašak zelena", "#9dbc5d", "Fabriano Elle Erre Verde pisello"], ["Zelena", "#7aaf43", "Fabriano Elle Erre Verde"], ["Maslinasta", "#63702c", "Fabriano Elle Erre Verdone"],
      ["Biserno siva", "#d1d8dc", "Fabriano Elle Erre Perla"], ["Svetlo siva", "#b0afab", "Fabriano Elle Erre China"], ["Gvozdeno siva", "#586068", "Fabriano Elle Erre Ferro"], ["Crna", "#2d2d2d", "Fabriano Elle Erre Nero"]] },
    { id: "plis", papir: "Pliš", stari: "Pliš", opis: "somotska, meka površina · 120 din, svi oblici", tex: "plis", plis: true, boje: [
      ["Bela", "#fffce9", "Pliš Fidji 115"], ["Breskva", "#efc594", "Pliš Coquillage 23"], ["Stara roze", "#ce8767", "Pliš Pink 31"], ["Lila", "#bb9db5", "Pliš Mauve 53"], ["Ljubičasta", "#582d71", "Pliš Pervenche 55"],
      ["Malina", "#a01c36", "Pliš Fushia 51"], ["Crvena", "#c21d22", "Pliš Pivoine 48"], ["Tamnocrvena", "#9c1a1d", "Pliš Tomate 16"], ["Cigla crvena", "#ad2e1c", "Pliš Chine 10"],
      ["Bordo", "#5a1219", "Pliš Bordeaux"], ["Limun žuta", "#fcd61c", "Pliš Lemon 161"], ["Narandžasta", "#ef5a14", "Pliš Orange 163"], ["Rđa", "#86301a", "Pliš Rouille 05"],
      ["Tamnobraon", "#572113", "Pliš Moka 15"], ["Bež", "#bda588", "Pliš Platine 27"], ["Lešnik", "#a6865d", "Pliš Uranus 154"], ["Sivobež", "#88785c", "Pliš Taupe 09"],
      ["Crna", "#262426", "Pliš Charbon 14"], ["Nebo plava", "#70b8e2", "Pliš Bora Bora 159"], ["Lavanda plava", "#7d9ccf", "Pliš 160"], ["Plavosiva", "#76858f", "Pliš Aquarius 12"],
      ["Grafit", "#43505f", "Pliš Polaire 20"], ["Kraljevsko plava", "#163596", "Pliš Ocean 50"], ["Teget", "#1e1e41", "Pliš Navy 151"], ["Tamni teget", "#272c4b", "Pliš Marine 13"],
      ["Avokado", "#506c49", "Pliš Avocat 11"], ["Smaragdno zelena", "#2e6a48", "Pliš Forest 125"]] }
  ];

  const OBLICI = {
    kl: { ime: "Klasična 13 × 17 cm", kratko: "Klasična 13 × 17", opis: "dugačak šiljat preklop sa zaobljenim vrhom" },
    kp: { ime: "Kvadratna 15 × 15 cm", kratko: "Kvadratna 15 × 15", opis: "veliki šiljat preklop sa zaobljenim vrhom" },
    kv: { ime: "Kvadratna 15 × 15 cm, na vađenje", kratko: "Na vađenje 15 × 15", opis: "džep bez preklopa, polukružni izrez za prst" },
    kr: { ime: "13 × 17 cm, ravan preklop", kratko: "Ravan preklop 13 × 17", opis: "uzak preklop sa kosim stranama, moderan izgled" },
    kd: { ime: "13 × 17 cm, na vađenje", kratko: "Na vađenje 13 × 17", opis: "džep bez preklopa, polukružni izrez za prst" }
  };
  // koja koverta iz cenovnika ima koji oblik
  const IZ_CENOVNIKA = { kov13: "kl", kov13r: "kr", kov13d: "kd", kov15: "kp", kov15v: "kv", kovplis: "kl", kovplis13r: "kr", kovplis13d: "kd", kovplis15: "kp", kovplis15v: "kv" };
  // plišana koverta bira samo pliš, obične sve ostale papire
  const grupeZa = kov => GRUPE.filter(g => !!g.plis === String(kov).startsWith("kovplis"));

  // naziv za kupca i porudžbinu: bez imena proizvođača (npr. „Ciklama (Sedefasti, 120 g)”);
  // pravi = tačan papir za naručivanje od dobavljača (npr. „Stardream Azalea No 106”), vidi se samo u adminu
  const gram = g => g.opis.split("· ")[1];
  const naziv = (g, b) => g.plis ? `${b[0]} (Pliš)` : `${b[0]} (${g.papir}, ${gram(g)})`;
  const stariNaziv = (g, b) => `${b[0]} (${g.stari}, ${g.plis ? b[2].replace(/^Pliš /, "") : gram(g)})`;   // stare porudžbine
  const sve = [];
  GRUPE.forEach(g => g.boje.forEach(b => sve.push({ g, ime: b[0], hex: b[1], naziv: naziv(g, b), stari: stariNaziv(g, b), pravi: b[2] })));
  const nadji = n => sve.find(x => x.naziv === n || x.stari === n) || null;
  // u tekstu porudžbine nađi izabranu boju i vrati tačan papir
  const pravi = t => { const x = t && [...sve].sort((a, b) => b.naziv.length - a.naziv.length).find(x => t.includes(x.naziv) || t.includes(x.stari)); return x ? x.pravi : null; };
  const svetla = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return .299 * r + .587 * g + .114 * b > 150; };

  let br = 0;
  // oblik: kl | kp | kv | kr | kd;  pogled: "z" (zatvorena) | "o" (otvorena, sa pozivnicom)
  function svg(oblik, pogled, boja, opts = {}) {
    const id = "km" + (++br), t = TEX[boja.g.tex] || null, c = boja.hex, imeO = OBLICI[oblik].ime;
    const tx = svetla(c) ? "#6b5d52" : c;
    const T = t ? `fill="url(#${id}t)" style="mix-blend-mode:overlay" opacity=".45"` : `fill="none"`;
    const papir = d => `<path d="${d}" fill="${c}"/><path d="${d}" ${T}/>`;
    const senka = d => `<g filter="url(#${id}s)"><path d="${d}" fill="${c}"/></g>`;
    const ivica = d => `<g filter="url(#${id}i)"><path d="${d}" fill="${c}"/></g>`;
    const svetlo = d => `<path d="${d}" fill="url(#${id}l)"/>` + (boja.g.sjaj ? `<path d="${d}" fill="url(#${id}p)"/>` : "");
    const rect = (w, h) => `M3 0 H${w - 3} Q${w} 0 ${w} 3 V${h - 3} Q${w} ${h} ${w - 3} ${h} H3 Q0 ${h} 0 ${h - 3} V3 Q0 0 3 0 Z`;
    const linije = (d, sa) => (sa ? `<path d="${d} Z" fill="#000" opacity=".035"/>` : "") +
      `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.2" transform="translate(0 1)"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/>`;
    const poz = (x, y, w, h, cx, y0) => `<g filter="url(#${id}i)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#fbf8f2"/>
      <text x="${cx}" y="${y0}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="10.5" letter-spacing="3" fill="#8d7f72">POZIVNICA ZA VENČANJE</text>
      <text x="${cx}" y="${y0 + 32}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="25" fill="${tx}">Jelena &amp; Marko</text>
      <text x="${cx}" y="${y0 + 52}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="10.5" letter-spacing="2" fill="#8d7f72">20 · 06 · 2027</text></g>`;
    let vb, body;
    if (oblik === "kr") {   // ravan preklop 13 × 17 (2 px = 1 mm): trapez dubine 34 mm, bez šavova na poleđini
      const W = 340, H = 260, R = rect(W, H);
      const FL = "M0 0 L340 0 L299 63 Q296 68 290 68 L50 68 Q44 68 41 63 Z";
      const FLO = "M0 0 L340 0 L299 -63 Q296 -68 290 -68 L50 -68 Q44 -68 41 -63 Z";
      if (pogled === "z") {
        vb = "-14 -14 368 294";
        body = senka(R) + `<path d="${R}" ${T}/>` + svetlo(R) +
          ivica(FL) + `<path d="${FL}" ${T}/>` + svetlo(FL) + `<path d="M2 1 L${W - 2} 1" stroke="#000" stroke-opacity=".12"/>`;
      } else {
        vb = "-14 -118 368 398";
        body = `<g filter="url(#${id}s)"><path d="${FLO}" fill="${c}"/><path d="${R}" fill="${c}"/></g>` +
          `<path d="${FLO}" ${T}/><path d="${FLO}" fill="#000" opacity=".12"/>` +
          poz(40, -104, 260, 250, 170, -70) +
          ivica(R) + `<path d="${R}" ${T}/>` + svetlo(R) + `<path d="M2 .8 L${W - 2} .8" stroke="#fff" stroke-opacity=".25"/>`;
      }
    } else if (oblik === "kl" || oblik === "kp") {
      const W = oblik === "kl" ? 340 : 260, H = 260, m = W / 2;
      const kx = oblik === "kl" ? 33 : 23, ky = oblik === "kl" ? 146 : 156, vy = oblik === "kl" ? 181 : 190;
      const FL = `M0 0 L${W} 0 L${m + kx} ${ky} Q${m} ${vy} ${m - kx} ${ky} Z`;
      const FLO = `M0 0 L${W} 0 L${m + kx} ${-ky} Q${m} ${-vy} ${m - kx} ${-ky} Z`;
      const ay = oblik === "kl" ? 128 : 138;
      const SEAM = `M4 256 L${m} ${ay} L${W - 4} 256`;
      if (pogled === "z") {
        vb = `-14 -14 ${W + 28} ${H + 34}`;
        body = senka(rect(W, H)) + `<path d="${rect(W, H)}" ${T}/>` + linije(SEAM, true) +
          ivica(FL) + `<path d="${FL}" ${T}/>` + svetlo(FL) + `<path d="M2 1 L${W - 2} 1" stroke="#000" stroke-opacity=".12"/>`;
      } else {
        const FR = `M0 0 L${m - 20} ${oblik === "kl" ? 112 : 104} Q${m} ${oblik === "kl" ? 127 : 116} ${m + 20} ${oblik === "kl" ? 112 : 104} L${W} 0 L${W} ${H} L0 ${H} Z`;
        vb = `-14 ${-vy - 14} ${W + 28} ${H + vy + 34}`;
        body = `<g filter="url(#${id}s)"><path d="${FLO}" fill="${c}"/><path d="${rect(W, H)}" fill="${c}"/></g>` +
          `<path d="${FLO}" ${T}/><path d="${rect(W, H)}" ${T}/><path d="${FLO}" fill="#000" opacity=".10"/><path d="${rect(W, H)}" fill="#000" opacity=".22"/>` +
          `<path d="M2 0 L${W - 2} 0" stroke="#000" stroke-opacity=".25"/>` +
          poz(oblik === "kl" ? 18 : 12, -70, W - (oblik === "kl" ? 36 : 24), 320, m, -34) +
          ivica(FR) + `<path d="${FR}" ${T}/>` + svetlo(FR) +
          `<path d="M4 256 L${m} ${oblik === "kl" ? 127 : 117} L${W - 4} 256" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/>`;
      }
    } else if (oblik === "kd") {   // džep 13 × 17 uspravno (2 px = 1 mm), otvor na kraćoj strani, izrez ⌀ 30 mm
      const SQ = "M0 0 L100 0 A30 30 0 0 0 160 0 L260 0 L260 340 L0 340 Z";
      const ivic = `<path d="M1 .8 L100 .8 M160 .8 L259 .8" stroke="#000" stroke-opacity=".18"/>`;
      if (pogled === "z") { vb = "-14 -14 288 374"; body = senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
      else { vb = "-14 -130 288 484"; body = poz(5, -116, 250, 330, 130, -80) + senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
    } else {
      const SQ = "M0 0 L108 0 A22 22 0 0 0 152 0 L260 0 L260 260 L0 260 Z";
      const ivic = `<path d="M1 .8 L108 .8 M152 .8 L259 .8" stroke="#000" stroke-opacity=".18"/>`;
      if (pogled === "z") { vb = "-14 -14 288 294"; body = senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
      else { vb = "-14 -110 288 390"; body = poz(10, -96, 240, 240, 130, -62) + senka(SQ) + `<path d="${SQ}" ${T}/>` + svetlo(SQ) + ivic; }
    }
    return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${imeO}, ${boja.naziv}"${opts.cls ? ` class="${opts.cls}"` : ""}>
      <defs>
        ${t ? `<pattern id="${id}t" patternUnits="userSpaceOnUse" width="${t.w}" height="${t.h}"><image href="${t.src}" width="${t.w}" height="${t.h}" preserveAspectRatio="none"/></pattern>` : ""}
        <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
        <radialGradient id="${id}p" cx=".28" cy=".18" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#3a2a22" flood-opacity=".22"/></filter>
        <filter id="${id}i" x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".32"/></filter>
      </defs>${body}</svg>`;
  }

  // kružići boja po grupama; izabrani = naziv boje (ili null)
  function kruzici(izabrani, grupe = GRUPE) {
    return grupe.map(g => `<div class="km-grupa"><div class="km-gl"><b>${g.papir}</b> ${g.opis}</div><div class="km-boje">` +
      g.boje.map(b => { const n = naziv(g, b); return `<button type="button" class="km-b${n === izabrani ? " on" : ""}" data-km="${n}" title="${b[0]}" aria-label="${n}" aria-pressed="${n === izabrani}" style="--b:${b[1]}${g.sjaj ? `;background-image:radial-gradient(circle at 30% 25%,rgba(255,255,255,.45),rgba(255,255,255,0) 65%),url(${TEX[g.tex].src})` : TEX[g.tex] ? `;background-image:url(${TEX[g.tex].src})` : ""}"></button>`; }).join("") +
      `</div></div>`).join("");
  }

  window.KovModel = { GRUPE, OBLICI, IZ_CENOVNIKA, grupeZa, sve, nadji, pravi, svg, kruzici, svetla };
})();
