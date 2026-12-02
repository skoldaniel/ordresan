// Gjord för Reparationskursen nivå 4, tema 23. Koden är filnamnet: owl23.js = OWL23
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "23. The Greeting",
  kod: "HELLO",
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
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "next week", opts: ["next week", "stamp", "postcard"] },
      { type: "listen", word: "lovely", opts: ["tomorrow", "postcard", "lovely"] },
      { type: "listen", word: "yesterday", opts: ["postcard", "yesterday", "tomorrow"] },
      { type: "listen", word: "hope", opts: ["yesterday", "lovely", "hope"] },
      { type: "listen", word: "send", opts: ["hope", "capital", "send"] },
      { type: "listen", word: "interesting", opts: ["hope", "yesterday", "interesting"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "holiday", opts: ["tomorrow", "best wishes", "holiday"] },
      { type: "pick", word: "tomorrow", opts: ["interesting", "send", "tomorrow"] },
      { type: "pick", word: "best wishes", opts: ["next week", "lovely", "best wishes"] },
      { type: "pick", word: "postcard", opts: ["holiday", "best wishes", "postcard"] },
      { type: "pick", word: "stamp", opts: ["lovely", "stamp", "best wishes"] },
      { type: "pick", word: "capital", opts: ["capital", "stamp", "best wishes"] },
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
