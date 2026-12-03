// Gjord för Reparationskursen nivå 4, tema 29. Koden är filnamnet: kiwi29.js = KIWI29
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "29. The Whole World",
  kod: "PLANET",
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
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "Europe" },
      { type: "intro", word: "Asia" },
      { type: "intro", word: "Africa" },
      { type: "intro", word: "North America" },
      { type: "intro", word: "South America" },
      { type: "intro", word: "Australia" },
      { type: "intro", word: "ocean" },
      { type: "intro", word: "sea" },
      { type: "intro", word: "river" },
      { type: "intro", word: "mountain" },
      { type: "intro", word: "island" },
      { type: "intro", word: "country" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "country", opts: ["country", "Australia", "river"] },
      { type: "pick", word: "island", opts: ["island", "Africa", "sea"] },
      { type: "pick", word: "South America", opts: ["South America", "island", "river"] },
      { type: "pick", word: "Australia", opts: ["country", "South America", "Australia"] },
      { type: "pick", word: "Asia", opts: ["mountain", "Asia", "North America"] },
      { type: "pick", word: "river", opts: ["mountain", "island", "river"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "sea", opts: ["sea", "Australia", "Africa"] },
      { type: "listen", word: "mountain", opts: ["Australia", "Asia", "mountain"] },
      { type: "listen", word: "Europe", opts: ["North America", "sea", "Europe"] },
      { type: "listen", word: "ocean", opts: ["South America", "island", "ocean"] },
      { type: "listen", word: "North America", opts: ["sea", "Australia", "North America"] },
      { type: "listen", word: "Africa", opts: ["Europe", "Africa", "country"] },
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
