// Gjord för Reparationskursen nivå 4, tema 27. Koden är filnamnet: goat27.js = GOAT27
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "27. Did I Win?",
  kod: "WINNER",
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
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "win" },
      { type: "intro", word: "lose" },
      { type: "intro", word: "race" },
      { type: "intro", word: "medal" },
      { type: "intro", word: "prize" },
      { type: "intro", word: "team" },
      { type: "intro", word: "match" },
      { type: "intro", word: "film" },
      { type: "intro", word: "email" },
      { type: "intro", word: "can" },
      { type: "intro", word: "must" },
      { type: "intro", word: "will" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "win", opts: ["team", "will", "win"] },
      { type: "pick", word: "medal", opts: ["lose", "medal", "can"] },
      { type: "pick", word: "can", opts: ["can", "win", "film"] },
      { type: "pick", word: "prize", opts: ["email", "can", "prize"] },
      { type: "pick", word: "film", opts: ["film", "race", "can"] },
      { type: "pick", word: "must", opts: ["must", "lose", "email"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "team", opts: ["win", "team", "must"] },
      { type: "listen", word: "will", opts: ["film", "will", "race"] },
      { type: "listen", word: "lose", opts: ["medal", "lose", "match"] },
      { type: "listen", word: "email", opts: ["email", "team", "win"] },
      { type: "listen", word: "race", opts: ["email", "race", "team"] },
      { type: "listen", word: "match", opts: ["win", "must", "match"] },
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
