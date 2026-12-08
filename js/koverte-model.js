/* Model koverte: oblici, boje papira i crtanje koverte u izabranoj boji (SVG).
   Koriste ga koverte.html (prikaz) i editor.html (izbor boje u porudžbini).
   Boje Dalí Bordeaux, 15 Stardream, svih 7 Artelibris, 3 Flora i 6 Plike papira su uzete sa naših fotografija uzoraka,
   ostale sa fotografija proizvođača i prodavca, pa su na ekranu približne. */
(function () {
  const TEX = {
    filc: { src: "slike/koverte/filc-tekstura.jpg?v=1", w: 240, h: 85 },
    art: { src: "slike/koverte/artelibris-tekstura.jpg?v=1", w: 412, h: 262 },
    plis: { src: "slike/koverte/plis-tekstura.jpg?v=1", w: 360, h: 280 },
    flora: { src: "slike/koverte/flora-tekstura.jpg?v=2", w: 360, h: 360 }
  };

  // [naziv za kupca, hex, (šifra kod dobavljača)]
  // Pliš: boje sa naše fotografije palete dobavljača (Ecume 24 nemamo); tamne su posvetljene jer ih je blic „pojeo”,
  // a Ocean 50 i Forest 125 su uzete sa naših fotografija gotovih plišanih koverti.
  const GRUPE = [
    { id: "dali", papir: "Dalí", opis: "filcana, hrapava površina · 200 g", tex: "filc", boje: [
      ["Bordo", "#80343d"], ["Crvena", "#aa2e3d"], ["Teget", "#30374f"], ["Crna", "#2f2c2b"],
      ["Ledeno siva", "#d6d7db"], ["Krem", "#f6f0d8"], ["Bela", "#f3f3f5"]] },
    { id: "sd", papir: "Stardream", opis: "sedefasti papir, biserni sjaj · 120 g", tex: null, sjaj: true, boje: [
      ["Biserno bela", "#f1efea", "No 88"], ["Topla bela", "#e8e1d1", "No 91"], ["Šampanj", "#e2d5b9", "No 92"],
      ["Breskva", "#f0d3b8", "No 102"], ["Puder roze", "#eab3b6", "No 103"], ["Ciklama", "#b3416a", "No 106"],
      ["Lavanda", "#9a89c2", "No 104"], ["Plava", "#8199cf", "No 112"], ["Tamnoplava", "#2f4659", "No 114"],
      ["Zelena", "#74903e", "No 111"], ["Zlatna", "#c99a3a", "No 95"], ["Antik zlatna", "#8f6d2b", "No 100"],
      ["Bronzana", "#4c3726", "No 101"], ["Srebrna", "#b0aeab", "No 108"], ["Grafit", "#3a3a3f", "No 116"]] },
    { id: "art", papir: "Artelibris", opis: "fina platnena tekstura · 120 g", tex: "art", boje: [
      ["Bela", "#efe9dc", "No 67"], ["Crvena", "#a81c24", "No 69"], ["Tamnocrvena", "#7d1220", "No 70"],
      ["Braon", "#44311f", "No 75"], ["Dimno siva", "#5a585c", "No 76"], ["Crna", "#2b2926", "No 77"],
      ["Tamnozelena", "#2a5a44", "No 72"]] },
    { id: "flora", papir: "Flora", opis: "prirodni papir sa vidljivim biljnim vlaknima · 130 g", tex: "flora", boje: [
      ["Prirodno siva", "#dcd8cc", "No 51"], ["Slonovača", "#dfd2b2", "No 53"], ["Kraft bež", "#bca97c", "No 54"]] },
    { id: "plike", papir: "Plike", opis: "baršunasto meka, gumirana površina · 140 g", tex: null, boje: [
      ["Braon", "#3b2d26", "No 127"], ["Crvena", "#a8121f", "No 120"], ["Bordo", "#6c1520", "No 121"],
      ["Teget", "#2a2742", "No 124"], ["Tamnozelena", "#1b4639", "No 123"], ["Crna", "#1c1c1c", "No 130"]] },
    { id: "ee", papir: "Fabriano Elle Erre", opis: "blago teksturisan karton · 220 g", tex: "filc", boje: [
      ["Bela", "#ececec"], ["Inje", "#e9e9e9"], ["Slonovača", "#dfd3c9"], ["Krem", "#decbb4"],
      ["Svetlo žuta", "#eeda80"], ["Limun žuta", "#eedb43"], ["Žuta", "#f0dc06"], ["Oker", "#e5a72b"],
      ["Narandžasto-žuta", "#e3951c"], ["Narandžasta", "#de8030"], ["Pečena zemlja", "#bf6c0d"], ["Braon", "#8c641a"],
      ["Svetlo roze", "#e3c1d1"], ["Roze", "#d992b5"], ["Crvena", "#d74854"], ["Trešnja", "#ce2e36"],
      ["Ljubičasta", "#91649c"], ["Svetloplava", "#aacfe2"], ["Nebo plava", "#3db1d8"], ["Azurna", "#019dd4"],
      ["Plava", "#275ca0"], ["Grašak zelena", "#9dbc5d"], ["Zelena", "#7aaf43"], ["Maslinasta", "#63702c"],
      ["Biserno siva", "#d1d8dc"], ["Svetlo siva", "#b0afab"], ["Gvozdeno siva", "#586068"], ["Crna", "#2d2d2d"]] },
    { id: "plis", papir: "Pliš", opis: "somotska, meka površina · 120 din, svi oblici", tex: "plis", plis: true, boje: [
      ["Bela", "#fffce9", "Fidji 115"], ["Breskva", "#efc594", "Coquillage 23"], ["Stara roze", "#ce8767", "Pink 31"], ["Lila", "#bb9db5", "Mauve 53"], ["Ljubičasta", "#582d71", "Pervenche 55"],
      ["Malina", "#a01c36", "Fushia 51"], ["Crvena", "#c21d22", "Pivoine 48"], ["Tamnocrvena", "#9c1a1d", "Tomate 16"], ["Cigla crvena", "#ad2e1c", "Chine 10"],
      ["Bordo", "#5a1219", "Bordeaux"], ["Limun žuta", "#fcd61c", "Lemon 161"], ["Narandžasta", "#ef5a14", "Orange 163"], ["Rđa", "#86301a", "Rouille 05"],
      ["Tamnobraon", "#572113", "Moka 15"], ["Bež", "#bda588", "Platine 27"], ["Lešnik", "#a6865d", "Uranus 154"], ["Sivobež", "#88785c", "Taupe 09"],
      ["Crna", "#262426", "Charbon 14"], ["Nebo plava", "#70b8e2", "Bora Bora 159"], ["Lavanda plava", "#7d9ccf", "160"], ["Plavosiva", "#76858f", "Aquarius 12"],
      ["Grafit", "#43505f", "Polaire 20"], ["Kraljevsko plava", "#163596", "Ocean 50"], ["Teget", "#1e1e41", "Navy 151"], ["Tamni teget", "#272c4b", "Marine 13"],
      ["Avokado", "#506c49", "Avocat 11"], ["Smaragdno zelena", "#2e6a48", "Forest 125"]] }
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

  const naziv = (g, b) => `${b[0]} (${g.papir}, ${(g.plis && b[2]) || g.opis.split("· ")[1]})`;
  const sve = [];
  GRUPE.forEach(g => g.boje.forEach(b => sve.push({ g, ime: b[0], hex: b[1], naziv: naziv(g, b) })));
  const nadji = n => sve.find(x => x.naziv === n) || null;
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
        <linearGradient id="${id}p" x1="0" y1="0" x2="1" y2=".7"><stop offset=".05" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".47" stop-color="#fff" stop-opacity=".24"/><stop offset=".6" stop-color="#fff" stop-opacity=".06"/><stop offset=".78" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#3a2a22" flood-opacity=".22"/></filter>
        <filter id="${id}i" x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".32"/></filter>
      </defs>${body}</svg>`;
  }

  // kružići boja po grupama; izabrani = naziv boje (ili null)
  function kruzici(izabrani, grupe = GRUPE) {
    return grupe.map(g => `<div class="km-grupa"><div class="km-gl"><b>${g.papir}</b> ${g.opis}</div><div class="km-boje">` +
      g.boje.map(b => { const n = naziv(g, b); return `<button type="button" class="km-b${n === izabrani ? " on" : ""}" data-km="${n}" title="${b[0]}${b[2] ? " · " + b[2] : ""}" aria-label="${n}" aria-pressed="${n === izabrani}" style="--b:${b[1]}${TEX[g.tex] ? `;background-image:url(${TEX[g.tex].src})` : g.sjaj ? ";background-image:linear-gradient(135deg,rgba(255,255,255,0) 25%,rgba(255,255,255,.42) 50%,rgba(255,255,255,0) 75%);background-blend-mode:normal;background-size:100% 100%" : ""}"></button>`; }).join("") +
      `</div></div>`).join("");
  }

  window.KovModel = { GRUPE, OBLICI, IZ_CENOVNIKA, grupeZa, sve, nadji, svg, kruzici, svetla };
})();
