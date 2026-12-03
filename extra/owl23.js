// Gjord för Reparationskursen nivå 4, tema 23. Koden är filnamnet: owl23.js = OWL23
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "23. The Greeting",
  kod: "LETTER",
  ord: {
    "postcard": { sv: "vykort", bild: e("💌") },
    "stamp": { sv: "frimärke", bild: e("🏷️") },
    "send": { sv: "skicka", bild: e("📬") },
    "holiday": { sv: "semester, lov", bild: e("🏖️") },
    "capital": { sv: "huvudstad", bild: e("🏛️") },
    "yesterday": { sv: "igår" },
    "tomorrow": { sv: "imorgon" },
    "next week": { sv: "nästa vecka" },
    "interesting": { sv: "intressant", bild: e("🤩") },
    "lovely": { sv: "härlig, underbar", bild: e("🌸") },
    "hope": { sv: "hoppas" },
    "best wishes": { sv: "hälsningar" },
  },
  stopp: [
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "postcard" },
      { type: "intro", word: "stamp" },
      { type: "intro", word: "send" },
      { type: "intro", word: "holiday" },
      { type: "intro", word: "capital" },
      { type: "intro", word: "yesterday" },
      { type: "intro", word: "tomorrow" },
      { type: "intro", word: "next week" },
      { type: "intro", word: "interesting" },
      { type: "intro", word: "lovely" },
      { type: "intro", word: "hope" },
      { type: "intro", word: "best wishes" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "holiday", opts: ["holiday", "stamp", "interesting"] },
      { type: "pick", word: "tomorrow", opts: ["tomorrow", "best wishes", "lovely"] },
      { type: "pick", word: "best wishes", opts: ["best wishes", "lovely", "tomorrow"] },
      { type: "pick", word: "postcard", opts: ["tomorrow", "postcard", "interesting"] },
      { type: "pick", word: "stamp", opts: ["stamp", "next week", "interesting"] },
      { type: "pick", word: "capital", opts: ["interesting", "send", "capital"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "next week", opts: ["send", "next week", "hope"] },
      { type: "listen", word: "lovely", opts: ["yesterday", "hope", "lovely"] },
      { type: "listen", word: "yesterday", opts: ["yesterday", "lovely", "stamp"] },
      { type: "listen", word: "hope", opts: ["lovely", "capital", "hope"] },
      { type: "listen", word: "send", opts: ["capital", "send", "yesterday"] },
      { type: "listen", word: "interesting", opts: ["interesting", "hope", "next week"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "holiday" },
      { type: "letters", word: "capital" },
      { type: "letters", word: "postcard" },
      { type: "letters", word: "hope" },
      { type: "letters", word: "send" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Jag är i Frankrike nu.", answer: "I am in France now.", extra: ["Paris"] },
      { type: "sentence", sv: "Paris är Frankrikes huvudstad.", answer: "Paris is the capital of France.", extra: ["holiday"], pic: "capital" },
      { type: "sentence", sv: "Jag hoppas att du har en härlig semester.", answer: "I hope you have a lovely holiday.", extra: ["send"], pic: "holiday" },
      { type: "sentence", sv: "Vi ses nästa vecka!", answer: "See you next week!", extra: ["tomorrow"] },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Where is Sam now?", answer: "He is in London now.", extra: ["Paris"] },
      { type: "answer", q: "What is the capital of England?", answer: "London is the capital of England.", extra: ["France"], pic: "capital" },
      { type: "answer", q: "Where do they go tomorrow?", answer: "They go to the zoo.", extra: ["bank"] },
      { type: "write", word: "stamp" },
      { type: "write", word: "lovely" },
    ] }
  ]
});
}
