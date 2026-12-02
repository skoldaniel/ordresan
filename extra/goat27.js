// Gjord för Reparationskursen nivå 4, tema 27. Koden är filnamnet: goat27.js = GOAT27
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "27. Did I Win?",
  kod: "GOALS",
  ord: {
    "win": { sv: "vinna", bild: e("🏆") },
    "lose": { sv: "förlora", bild: e("👎") },
    "race": { sv: "lopp, tävling", bild: e("🏁") },
    "medal": { sv: "medalj", bild: e("🥇") },
    "prize": { sv: "pris", bild: e("🎁") },
    "team": { sv: "lag", bild: e("👥") },
    "match": { sv: "match", bild: e("🆚") },
    "film": { sv: "film", bild: e("🎬") },
    "email": { sv: "mejl", bild: e("📧") },
    "can": { sv: "kan" },
    "must": { sv: "måste" },
    "will": { sv: "ska, kommer att" },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "team", opts: ["must", "lose", "team"] },
      { type: "listen", word: "will", opts: ["will", "can", "match"] },
      { type: "listen", word: "lose", opts: ["lose", "will", "email"] },
      { type: "listen", word: "email", opts: ["email", "will", "film"] },
      { type: "listen", word: "race", opts: ["match", "must", "race"] },
      { type: "listen", word: "match", opts: ["match", "race", "can"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "win", opts: ["lose", "team", "win"] },
      { type: "pick", word: "medal", opts: ["email", "race", "medal"] },
      { type: "pick", word: "can", opts: ["email", "can", "prize"] },
      { type: "pick", word: "prize", opts: ["prize", "will", "win"] },
      { type: "pick", word: "film", opts: ["team", "must", "film"] },
      { type: "pick", word: "must", opts: ["lose", "must", "prize"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "lose" },
      { type: "letters", word: "film" },
      { type: "letters", word: "win" },
      { type: "letters", word: "team" },
      { type: "letters", word: "can" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Vann du loppet?", answer: "Did you win the race?", extra: ["won"], pic: "race" },
      { type: "sentence", sv: "Såg de filmen?", answer: "Did they see the film?", extra: ["saw"], pic: "film" },
      { type: "sentence", sv: "Kan du simma fort?", answer: "Can you swim fast?", extra: ["Do"] },
      { type: "sentence", sv: "Vi måste gå hem nu.", answer: "We must go home now.", extra: ["can"] },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Who won the race?", answer: "Leo won the race.", extra: ["Sam"], pic: "race" },
      { type: "answer", q: "What did Leo get?", answer: "He got a gold medal.", extra: ["prize"], pic: "medal" },
      { type: "answer", q: "Who did Sam write an email to?", answer: "He wrote an email to Grandma.", extra: ["film"], pic: "email" },
      { type: "write", word: "race" },
      { type: "write", word: "must" },
    ] }
  ]
});
}
