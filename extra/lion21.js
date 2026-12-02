// Gjord för Reparationskursen nivå 4, tema 21. Koden är filnamnet: lion21.js = LION21
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "21. I Play, She Plays",
  kod: "PLAYS",
  ord: {
    "helps": { sv: "hjälper", bild: e("🤝") },
    "watches": { sv: "tittar på", bild: e("📺") },
    "drives": { sv: "kör", bild: e("🚗") },
    "tries": { sv: "försöker", bild: e("💪") },
    "travels": { sv: "reser", bild: e("✈️") },
    "tells": { sv: "berättar", bild: e("💬") },
    "speaks": { sv: "talar, pratar", bild: e("🗣️") },
    "pays": { sv: "betalar", bild: e("💳") },
    "writes": { sv: "skriver", bild: e("✍️") },
    "cries": { sv: "gråter", bild: e("😢") },
    "lives": { sv: "bor", bild: e("🏠") },
    "washes": { sv: "tvättar", bild: e("🧼") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "writes", opts: ["drives", "writes", "watches"] },
      { type: "listen", word: "helps", opts: ["watches", "pays", "helps"] },
      { type: "listen", word: "washes", opts: ["washes", "pays", "cries"] },
      { type: "listen", word: "tells", opts: ["writes", "cries", "tells"] },
      { type: "listen", word: "tries", opts: ["speaks", "tries", "washes"] },
      { type: "listen", word: "watches", opts: ["watches", "washes", "drives"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "cries", opts: ["drives", "writes", "cries"] },
      { type: "pick", word: "pays", opts: ["writes", "pays", "speaks"] },
      { type: "pick", word: "travels", opts: ["travels", "washes", "helps"] },
      { type: "pick", word: "lives", opts: ["tries", "lives", "watches"] },
      { type: "pick", word: "speaks", opts: ["watches", "speaks", "cries"] },
      { type: "pick", word: "drives", opts: ["drives", "speaks", "travels"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "cries" },
      { type: "letters", word: "helps" },
      { type: "letters", word: "tells" },
      { type: "letters", word: "tries" },
      { type: "letters", word: "lives" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Min syster spelar piano.", answer: "My sister plays the piano.", extra: ["play"] },
      { type: "sentence", sv: "Min bror kör väldigt fort.", answer: "My brother drives very fast.", extra: ["drive"], pic: "drives" },
      { type: "sentence", sv: "Vår lärare bor i London.", answer: "Our teacher lives in London.", extra: ["live"], pic: "lives" },
      { type: "sentence", sv: "Hon talar tre språk.", answer: "She speaks three languages.", extra: ["speak"], pic: "speaks" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Where does Sam live?", answer: "He lives in a small town.", extra: ["live"], pic: "lives" },
      { type: "answer", q: "Who drives Sam to school?", answer: "Dad drives Sam to school.", extra: ["drive"], pic: "drives" },
      { type: "answer", q: "What does Sam wash on Saturdays?", answer: "He washes the car.", extra: ["wash"], pic: "washes" },
      { type: "write", word: "pays" },
      { type: "write", word: "drives" },
    ] }
  ]
});
}
