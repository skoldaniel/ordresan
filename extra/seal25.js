// Gjord för Reparationskursen nivå 4, tema 25. Koden är filnamnet: seal25.js = SEAL25
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "25. Do & Does",
  kod: "DAILY",
  ord: {
    "get up": { sv: "går upp", bild: e("⏰") },
    "have breakfast": { sv: "äter frukost", bild: e("🥣") },
    "go to bed": { sv: "går och lägger sig", bild: e("🛏️") },
    "brush your teeth": { sv: "borstar tänderna", bild: e("🪥") },
    "every day": { sv: "varje dag" },
    "always": { sv: "alltid" },
    "often": { sv: "ofta" },
    "sometimes": { sv: "ibland" },
    "never": { sv: "aldrig" },
    "usually": { sv: "brukar, oftast" },
    "question": { sv: "fråga", bild: e("🙋") },
    "answer": { sv: "svar, svara", bild: e("💬") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "never", opts: ["go to bed", "never", "usually"] },
      { type: "listen", word: "have breakfast", opts: ["go to bed", "usually", "have breakfast"] },
      { type: "listen", word: "usually", opts: ["question", "usually", "answer"] },
      { type: "listen", word: "always", opts: ["brush your teeth", "often", "always"] },
      { type: "listen", word: "answer", opts: ["sometimes", "answer", "usually"] },
      { type: "listen", word: "go to bed", opts: ["question", "go to bed", "sometimes"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "question", opts: ["never", "question", "get up"] },
      { type: "pick", word: "sometimes", opts: ["question", "sometimes", "brush your teeth"] },
      { type: "pick", word: "every day", opts: ["sometimes", "never", "every day"] },
      { type: "pick", word: "brush your teeth", opts: ["never", "brush your teeth", "get up"] },
      { type: "pick", word: "get up", opts: ["brush your teeth", "get up", "have breakfast"] },
      { type: "pick", word: "often", opts: ["often", "never", "answer"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "question" },
      { type: "letters", word: "answer" },
      { type: "letters", word: "always" },
      { type: "letters", word: "never" },
      { type: "letters", word: "sometimes" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Tycker du om te?", answer: "Do you like tea?", extra: ["Does"] },
      { type: "sentence", sv: "Talar hon tyska?", answer: "Does she speak German?", extra: ["Do"] },
      { type: "sentence", sv: "Jag går alltid upp klockan sju.", answer: "I always get up at seven.", extra: ["never"], pic: "get up" },
      { type: "sentence", sv: "Vi går aldrig och lägger oss sent.", answer: "We never go to bed late.", extra: ["always"], pic: "go to bed" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Who does Sam have breakfast with?", answer: "He has breakfast with Mia.", extra: ["have"], pic: "have breakfast" },
      { type: "answer", q: "Where do Sam and Mia go after breakfast?", answer: "They go to school.", extra: ["goes"] },
      { type: "answer", q: "What does Sam often play after school?", answer: "He often plays tennis.", extra: ["play"] },
      { type: "write", word: "often" },
      { type: "write", word: "usually" },
    ] }
  ]
});
}
