/* EXTRAÖVNING – koden är filnamnet: moon3.js = koden MOON3
   Gjord för: Elev 1, öva stavning på kläder (tema 11).
   Samma format som resorna i mappen resor/ (se resor/MALL.js).
   Behöver INTE stå i resor.js – lägg bara filen i mappen extra/. */
{
const s = ORDRESAN.svg;
ORDRESAN.add({
  titel: "Clothes – stavning",
  kod: "WINTER",
  ord: {
    hat:    { sv: "mössa",    bild: s('<path d="M14 44a18 22 0 0 1 36 0Z"/><rect x="10" y="44" width="44" height="10" rx="3"/><circle cx="32" cy="15" r="5"/>') },
    scarf:  { sv: "halsduk",  bild: s('<path d="M12 14c10 6 30 6 40 0v10c-10 6-30 6-40 0Z"/><path d="M36 28v24h10V26"/><path d="M38 52v5M42 52v5"/>') },
    gloves: { sv: "handskar", bild: s('<path d="M22 48V24a10 10 0 0 1 20 0v6l6-6a4 4 0 0 1 6 5L42 43v5Z"/><rect x="20" y="48" width="24" height="9" rx="2"/>') },
    jacket: { sv: "jacka",    bild: s('<path d="M24 8l-12 6-6 20 8 2v22h36V36l8-2-6-20-12-6c-2 4-5 6-8 6s-6-2-8-6Z"/><path d="M32 14v44"/>') },
    socks:  { sv: "strumpor", bild: s('<path d="M20 6h14v28l12 10a6 6 0 0 1-4 10H26a10 10 0 0 1-6-4Z"/><path d="M20 14h14"/>') },
    shoes:  { sv: "skor",     bild: s('<path d="M6 46V30l12-2c4 6 10 8 16 8 10 0 20 4 24 10v4H6Z"/><path d="M6 50h52M22 30l4 6M28 31l3 5"/>') }
  },
  stopp: [
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "hat" },
      { type: "intro", word: "scarf" },
      { type: "intro", word: "gloves" },
      { type: "intro", word: "jacket" },
      { type: "intro", word: "socks" },
      { type: "intro", word: "shoes" } ] },
    { title: "Titta och välj", sv: "Vilket ord passar bilden?", tasks: [
      { type: "pick", word: "scarf",  opts: ["scarf", "socks", "shoes"] },
      { type: "pick", word: "shoes",  opts: ["shoes", "socks", "hat"] },
      { type: "pick", word: "gloves", opts: ["gloves", "jacket", "scarf"] },
      { type: "pick", word: "hat",    opts: ["hat", "shoes", "jacket"] } ] },
    { title: "Lyssna", sv: "Hör ordet och välj bild", tasks: [
      { type: "listen", word: "hat",    opts: ["hat", "scarf", "socks"] },
      { type: "listen", word: "gloves", opts: ["gloves", "jacket", "shoes"] },
      { type: "listen", word: "socks",  opts: ["socks", "shoes", "hat"] },
      { type: "listen", word: "jacket", opts: ["jacket", "scarf", "gloves"] } ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "hat" },
      { type: "letters", word: "socks" },
      { type: "letters", word: "shoes" },
      { type: "letters", word: "scarf" },
      { type: "letters", word: "jacket" },
      { type: "letters", word: "gloves" } ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Jag har en mössa.",  answer: "I have a hat.",     extra: ["scarf"], pic: "hat" },
      { type: "sentence", sv: "Jag har en jacka.",  answer: "I have a jacket.",  extra: ["socks"], pic: "jacket" },
      { type: "answer",   q: "Is it a scarf?",      answer: "Yes, it is.",       extra: ["isn't."], pic: "scarf" } ] },
    { title: "Skriv själv", sv: "Skriv ordet på engelska", tasks: [
      { type: "write", word: "hat" },
      { type: "write", word: "socks" },
      { type: "write", word: "shoes" },
      { type: "write", word: "scarf" },
      { type: "write", word: "gloves" },
      { type: "write", word: "jacket" } ] }
  ]
});
}
