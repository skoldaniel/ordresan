// Gjord för Reparationskursen nivå 4, tema 22. Koden är filnamnet: fox22.js = FOX22
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "22. The Robbery",
  kod: "THIEF",
  ord: {
    "robber": { sv: "rånare", bild: e("🦹") },
    "mask": { sv: "mask", bild: e("🎭") },
    "bag": { sv: "väska, påse", bild: e("👜") },
    "steal": { sv: "stjäla", bild: e("💰") },
    "shout": { sv: "ropa, skrika", bild: e("📢") },
    "scared": { sv: "rädd", bild: e("😨") },
    "brave": { sv: "modig", bild: e("🦸") },
    "run away": { sv: "springa iväg", bild: e("🏃") },
    "chase": { sv: "jaga", bild: e("🏎️") },
    "catch": { sv: "fånga", bild: e("🫴") },
    "prison": { sv: "fängelse", bild: e("🔒") },
    "quickly": { sv: "snabbt", bild: e("⚡") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "shout", opts: ["shout", "prison", "robber"] },
      { type: "listen", word: "mask", opts: ["run away", "mask", "scared"] },
      { type: "listen", word: "prison", opts: ["catch", "mask", "prison"] },
      { type: "listen", word: "brave", opts: ["scared", "brave", "prison"] },
      { type: "listen", word: "chase", opts: ["chase", "bag", "brave"] },
      { type: "listen", word: "catch", opts: ["quickly", "shout", "catch"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "scared", opts: ["scared", "run away", "robber"] },
      { type: "pick", word: "quickly", opts: ["brave", "shout", "quickly"] },
      { type: "pick", word: "run away", opts: ["run away", "catch", "brave"] },
      { type: "pick", word: "robber", opts: ["scared", "robber", "prison"] },
      { type: "pick", word: "steal", opts: ["prison", "steal", "robber"] },
      { type: "pick", word: "bag", opts: ["bag", "quickly", "catch"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "catch" },
      { type: "letters", word: "shout" },
      { type: "letters", word: "chase" },
      { type: "letters", word: "mask" },
      { type: "letters", word: "brave" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Rånaren har en mask.", answer: "The robber has a mask.", extra: ["bag"], pic: "mask" },
      { type: "sentence", sv: "Kvinnan är väldigt rädd.", answer: "The woman is very scared.", extra: ["brave"], pic: "scared" },
      { type: "sentence", sv: "Polisen jagar rånaren.", answer: "The police chase the robber.", extra: ["catch"], pic: "chase" },
      { type: "sentence", sv: "Han hamnar i fängelse.", answer: "He goes to prison.", extra: ["bank"], pic: "prison" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Who was very scared?", answer: "The woman was very scared.", extra: ["brave"], pic: "scared" },
      { type: "answer", q: "Where did the woman put the money?", answer: "She put the money in a big bag.", extra: ["mask"], pic: "bag" },
      { type: "answer", q: "Where is the robber now?", answer: "He is in prison now.", extra: ["bank"], pic: "prison" },
      { type: "write", word: "bag" },
      { type: "write", word: "steal" },
    ] }
  ]
});
}
