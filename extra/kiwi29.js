// Gjord för Reparationskursen nivå 4, tema 29. Koden är filnamnet: kiwi29.js = KIWI29
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "29. The Whole World",
  kod: "GLOBE",
  ord: {
    "Europe": { sv: "Europa", bild: e("🏰") },
    "Asia": { sv: "Asien", bild: e("🐼") },
    "Africa": { sv: "Afrika", bild: e("🦒") },
    "North America": { sv: "Nordamerika", bild: e("🗽") },
    "South America": { sv: "Sydamerika", bild: e("🦜") },
    "Australia": { sv: "Australien", bild: e("🦘") },
    "ocean": { sv: "världshav", bild: e("🌊") },
    "sea": { sv: "hav", bild: e("⛵") },
    "river": { sv: "flod", bild: e("🏞️") },
    "mountain": { sv: "berg", bild: e("⛰️") },
    "island": { sv: "ö", bild: e("🏝️") },
    "country": { sv: "land", bild: e("🗺️") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "sea", opts: ["Australia", "island", "sea"] },
      { type: "listen", word: "mountain", opts: ["sea", "mountain", "North America"] },
      { type: "listen", word: "Europe", opts: ["country", "sea", "Europe"] },
      { type: "listen", word: "ocean", opts: ["mountain", "ocean", "sea"] },
      { type: "listen", word: "North America", opts: ["mountain", "North America", "South America"] },
      { type: "listen", word: "Africa", opts: ["mountain", "Africa", "North America"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "country", opts: ["country", "mountain", "sea"] },
      { type: "pick", word: "island", opts: ["island", "Australia", "Africa"] },
      { type: "pick", word: "South America", opts: ["ocean", "Asia", "South America"] },
      { type: "pick", word: "Australia", opts: ["Africa", "sea", "Australia"] },
      { type: "pick", word: "Asia", opts: ["Australia", "river", "Asia"] },
      { type: "pick", word: "river", opts: ["Australia", "North America", "river"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "Africa" },
      { type: "letters", word: "Europe" },
      { type: "letters", word: "island" },
      { type: "letters", word: "ocean" },
      { type: "letters", word: "Asia" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Sverige ligger i Europa.", answer: "Sweden is in Europe.", extra: ["Asia"], pic: "Europe" },
      { type: "sentence", sv: "Island är en ö.", answer: "Iceland is an island.", extra: ["river"], pic: "island" },
      { type: "sentence", sv: "Mount Everest är ett väldigt högt berg.", answer: "Mount Everest is a very high mountain.", extra: ["island"], pic: "mountain" },
      { type: "sentence", sv: "London är Englands huvudstad.", answer: "London is the capital of England.", extra: ["country"] },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "What was Grandpa?", answer: "He was a sailor.", extra: ["is"] },
      { type: "answer", q: "What country does Grandpa like best?", answer: "He likes Australia best.", extra: ["Africa"], pic: "Australia" },
      { type: "answer", q: "Where does Sam want to go?", answer: "He wants to go to Iceland.", extra: ["Asia"], pic: "island" },
      { type: "write", word: "sea" },
      { type: "write", word: "river" },
    ] }
  ]
});
}
