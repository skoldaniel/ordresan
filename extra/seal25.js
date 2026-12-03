// Gjord för Reparationskursen nivå 4, tema 25. Koden är filnamnet: seal25.js = SEAL25
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "25. Do & Does",
  kod: "SCHOOL",
  ord: {
    "get up": { sv: "går upp", bild: e("⏰") },
    "have breakfast": { sv: "äter frukost", bild: e("🥣") },
    "go to bed": { sv: "går och lägger sig", bild: e("🛏️") },
    "brush your teeth": { sv: "borstar tänderna", bild: e("🦷") },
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
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "get up" },
      { type: "intro", word: "have breakfast" },
      { type: "intro", word: "go to bed" },
      { type: "intro", word: "brush your teeth" },
      { type: "intro", word: "every day" },
      { type: "intro", word: "always" },
      { type: "intro", word: "often" },
      { type: "intro", word: "sometimes" },
      { type: "intro", word: "never" },
      { type: "intro", word: "usually" },
      { type: "intro", word: "question" },
      { type: "intro", word: "answer" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "question", opts: ["go to bed", "question", "never"] },
      { type: "pick", word: "sometimes", opts: ["get up", "question", "sometimes"] },
      { type: "pick", word: "every day", opts: ["every day", "go to bed", "brush your teeth"] },
      { type: "pick", word: "brush your teeth", opts: ["answer", "go to bed", "brush your teeth"] },
      { type: "pick", word: "get up", opts: ["get up", "brush your teeth", "answer"] },
      { type: "pick", word: "often", opts: ["have breakfast", "question", "often"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "never", opts: ["have breakfast", "never", "question"] },
      { type: "listen", word: "have breakfast", opts: ["never", "question", "have breakfast"] },
      { type: "listen", word: "usually", opts: ["brush your teeth", "usually", "get up"] },
      { type: "listen", word: "always", opts: ["have breakfast", "always", "get up"] },
      { type: "listen", word: "answer", opts: ["answer", "sometimes", "get up"] },
      { type: "listen", word: "go to bed", opts: ["every day", "go to bed", "brush your teeth"] },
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
