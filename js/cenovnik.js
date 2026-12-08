/* =========================================================
   MANGO CENOVNIK: jedno mesto za cene, koriste ga kalkulator i editor.
   Cene su u dinarima po komadu, osim „fixed“ (jednom po porudžbini).
   ========================================================= */
window.CENOVNIK = {
  minQty: 30,                     // važi za sve, osim ako papir ima svoj minQty (pasoš = 40)
  formats: [            // kov = koja koverta ide uz format; pasos = format samo za boarding pass / pasoš
    { id: "125", name: "12,5 × 16,5 cm", note: "uspravna, koverta 13 × 17 cm", price: 0, kov: ["kov13", "kov13r", "kov13d", "kovplis", "kovplis13r", "kovplis13d", "kovstamp"] },
    { id: "150", name: "15 × 15 cm",     note: "kvadratna, koverta 15 × 15 cm", price: 0, kov: ["kov15", "kov15v", "kovplis15", "kovplis15v"] },
    { id: "165", name: "16,5 × 12,5 cm", note: "položena, koverta 13 × 17 cm", price: 0, kov: ["kov13", "kov13r", "kov13d", "kovplis", "kovplis13r", "kovplis13d", "kovstamp"], kalk: false },   // kalk: false = ne nudi se u kalkulatoru (ostaje za položene šablone u editoru)
    { id: "pas", name: "Pasoš 15 × 12 cm + karta 17 × 7 cm", note: "korica pasoša i boarding karta, bez koverte", price: 0, kov: [], pasos: true },   // samo uz papir „Boarding pass / pasoš”
  ],
  papers: [              // duplex = doplata za dvostranu štampu (null = nije moguće / uključeno)
    { id: "350",   name: "350g papir",      note: "gladak, čisto beo · 350 g", price: 60,  duplex: 20 },
    { id: "hrap",  name: "Hrapavi papir",   note: "reljefna površina, struktura se oseća pod prstima · 320 g", price: 80,  duplex: 20 },
    { id: "sedef", name: "Sedefasti papir", note: "nežno presijava na svetlu, kao biser · 285 g", price: 80,  duplex: 20 },
    // foliotisak ide samo na 350g papir sa mat laminacijom; cena uključuje papir i laminaciju
    { id: "folio", name: "Foliotisak",      note: "350g papir, mat laminacija + zlatna, rose gold, srebrna ili crvena folija", price: 130, duplex: 30 },
    { id: "pasos", name: "Boarding pass / pasoš", note: "350g papir + mat laminacija + foliotisak", price: 200, duplex: null, minQty: 40 },
  ],
  // group = može samo jedno iz grupe; needs = ide samo uz drugi dodatak; papir = samo uz taj papir (digitalna štampa);
  // pasos = samo uz boarding pass / pasoš (uz njih ne idu ostali dodaci); uzKov = samo kad je izabrana koverta; bezKov = isključuje kovertu (i obrnuto); klise = jednokratna izrada klišea
  extras: [
    { id: "dvo",    name: "Dvostrana štampa",       note: "+20 din, uz foliotisak +30 din", price: 20 },
    { id: "mat",    name: "Mat laminacija",         note: "baršunasto mat završna obrada, bez odsjaja · samo na 350g papiru", price: 20, papir: "350" },
    { id: "kov13",  name: "Koverta 13 × 17 cm",     note: "za format 12,5 × 16,5, boja po želji", price: 40, group: "kov" },
    { id: "kov13r", name: "Koverta 13 × 17 cm, ravan preklop", note: "uzak preklop sa kosim stranama, boja po želji", price: 50, group: "kov" },
    { id: "kov13d", name: "Koverta 13 × 17 cm, na vađenje", note: "džep bez preklopa, pozivnica se izvlači, boja po želji", price: 50, group: "kov" },
    { id: "kovplis", name: "Plišana koverta 13 × 17 cm", note: "somotska, 41 boja", price: 120, group: "kov" },
    { id: "kovplis13r", name: "Plišana koverta 13 × 17 cm, ravan preklop", note: "somotska, 41 boja", price: 120, group: "kov" },
    { id: "kovplis13d", name: "Plišana koverta 13 × 17 cm, na vađenje", note: "somotska, 41 boja", price: 120, group: "kov" },
    { id: "kovplis15", name: "Plišana koverta 15 × 15 cm", note: "somotska, 41 boja", price: 120, group: "kov" },
    { id: "kovplis15v", name: "Plišana koverta 15 × 15 cm, na vađenje", note: "somotska, 41 boja", price: 120, group: "kov" },
    { id: "kovstamp", name: "Štampana koverta 13 × 17 cm", note: "sa šarom, npr. tačkice (koverta 40 + štampa 50 din)", price: 90, group: "kov" },
    { id: "kov15",  name: "Koverta 15 × 15 cm",     note: "standardno pismo, boja po želji", price: 50, group: "kov" },
    { id: "kov15v", name: "Koverta 15 × 15 cm, na vađenje", note: "pozivnica se izvlači, boja po želji", price: 50, group: "kov" },
    { id: "kzt",    name: "Zlatotisak inicijala na koverti", note: "opciono, naplaćuje se posebno: kliše 4800 din jednom + 40 din po koverti", price: 40, klise: 4800, uzKov: true },
    { id: "kbl",    name: "Blindruk na koverti",    note: "opciono, utisnut ili istisnut (na plišu samo utisnut), naplaćuje se posebno: kliše 4800 din jednom + 40 din po koverti", price: 40, klise: 4800, uzKov: true },
    { id: "pecat",  name: "Voštani pečat",          note: "boja i motiv po izboru", price: 30 },
    { id: "paus",   name: "Paus papir omot",        note: "providni omot oko pozivnice, ide umesto koverte", price: 50, bezKov: true },
    { id: "avion",  name: "Akrilni zlatni aviončić", note: "Dobijate zlatne akrilne aviončiće i konopčiće, a pozivnice povezujete sami. Samo uz boarding pass / pasoš.", price: 30, pasos: true },
    { id: "vez",    name: "Naše vezivanje",         note: "Stižu vam gotove pozivnice, već povezane i ukrašene zlatnim aviončićem, spremne za deljenje. Ide uz aviončić.", price: 20, needs: "avion", pasos: true },
  ],
  fixed: [                // jednokratni troškovi, bez obzira na količinu
    { name: "Grafička priprema i provera", note: "pregledamo dizajn, doteramo ga za štampu i šaljemo vam na uvid", price: 1000 },
  ],
  // Samo elektronska pozivnica (bez štampe). Uz štampane pozivnice je gratis.
  // akcija: akcijska cena (npr. 1500) ili null; dok je postavljena, stara cena se prikazuje precrtana.
  epozivnica: { name: "Elektronska pozivnica", price: 2000, akcija: null },
  discounts: [],          // popusti na količinu, npr. { from: 100, pct: 5 } (trenutno nema)
};
