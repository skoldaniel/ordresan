// Gjord för Reparationskursen nivå 4, tema 24. Koden är filnamnet: frog24.js = FROG24
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "24. I'm Singing in the Rain",
  kod: "SINGER",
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
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "singing" },
      { type: "intro", word: "reading" },
      { type: "intro", word: "sleeping" },
      { type: "intro", word: "laughing" },
      { type: "intro", word: "sitting" },
      { type: "intro", word: "running" },
      { type: "intro", word: "dancing" },
      { type: "intro", word: "fishing" },
      { type: "intro", word: "eating" },
      { type: "intro", word: "drinking" },
      { type: "intro", word: "climbing" },
      { type: "intro", word: "snowing" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "reading", opts: ["sleeping", "reading", "snowing"] },
      { type: "pick", word: "laughing", opts: ["eating", "snowing", "laughing"] },
      { type: "pick", word: "sleeping", opts: ["eating", "reading", "sleeping"] },
      { type: "pick", word: "drinking", opts: ["snowing", "sleeping", "drinking"] },
      { type: "pick", word: "dancing", opts: ["sitting", "reading", "dancing"] },
      { type: "pick", word: "snowing", opts: ["snowing", "singing", "climbing"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "sitting", opts: ["sitting", "dancing", "reading"] },
      { type: "listen", word: "fishing", opts: ["fishing", "climbing", "laughing"] },
      { type: "listen", word: "eating", opts: ["sitting", "snowing", "eating"] },
      { type: "listen", word: "singing", opts: ["sitting", "sleeping", "singing"] },
      { type: "listen", word: "running", opts: ["sleeping", "running", "snowing"] },
      { type: "listen", word: "climbing", opts: ["laughing", "climbing", "sleeping"] },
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
