// Gjord för Reparationskursen nivå 4, tema 24. Koden är filnamnet: frog24.js = FROG24
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "24. I'm Singing in the Rain",
  kod: "MUSIC",
  ord: {
    "singing": { sv: "sjunger", bild: e("🎤") },
    "reading": { sv: "läser", bild: e("📖") },
    "sleeping": { sv: "sover", bild: e("😴") },
    "laughing": { sv: "skrattar", bild: e("😂") },
    "sitting": { sv: "sitter", bild: e("🪑") },
    "running": { sv: "springer", bild: e("🏃") },
    "dancing": { sv: "dansar", bild: e("💃") },
    "fishing": { sv: "fiskar", bild: e("🎣") },
    "eating": { sv: "äter", bild: e("🍽️") },
    "drinking": { sv: "dricker", bild: e("🥤") },
    "climbing": { sv: "klättrar", bild: e("🧗") },
    "snowing": { sv: "snöar", bild: e("❄️") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "sitting", opts: ["reading", "sitting", "snowing"] },
      { type: "listen", word: "fishing", opts: ["eating", "snowing", "fishing"] },
      { type: "listen", word: "eating", opts: ["fishing", "reading", "eating"] },
      { type: "listen", word: "singing", opts: ["climbing", "laughing", "singing"] },
      { type: "listen", word: "running", opts: ["sitting", "reading", "running"] },
      { type: "listen", word: "climbing", opts: ["singing", "climbing", "laughing"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "reading", opts: ["running", "reading", "sleeping"] },
      { type: "pick", word: "laughing", opts: ["laughing", "climbing", "snowing"] },
      { type: "pick", word: "sleeping", opts: ["running", "snowing", "sleeping"] },
      { type: "pick", word: "drinking", opts: ["laughing", "reading", "drinking"] },
      { type: "pick", word: "dancing", opts: ["sleeping", "dancing", "snowing"] },
      { type: "pick", word: "snowing", opts: ["snowing", "drinking", "laughing"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "sitting" },
      { type: "letters", word: "running" },
      { type: "letters", word: "singing" },
      { type: "letters", word: "eating" },
      { type: "letters", word: "reading" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Hon läser en bok.", answer: "She is reading a book.", extra: ["are"], pic: "reading" },
      { type: "sentence", sv: "Bebisen sover.", answer: "The baby is sleeping.", extra: ["am"], pic: "sleeping" },
      { type: "sentence", sv: "Jag äter ett äpple.", answer: "I am eating an apple.", extra: ["is"], pic: "eating" },
      { type: "sentence", sv: "De dansar tillsammans.", answer: "They are dancing together.", extra: ["is"], pic: "dancing" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "What is Mum doing?", answer: "She is reading a book.", extra: ["sleeping"], pic: "reading" },
      { type: "answer", q: "Who is singing in the kitchen?", answer: "Dad is singing in the kitchen.", extra: ["Mum"], pic: "singing" },
      { type: "answer", q: "Who is sleeping?", answer: "The baby is sleeping.", extra: ["Dad"], pic: "sleeping" },
      { type: "write", word: "dancing" },
      { type: "write", word: "fishing" },
    ] }
  ]
});
}
