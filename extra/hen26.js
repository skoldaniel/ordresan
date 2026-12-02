// Gjord för Reparationskursen nivå 4, tema 26. Koden är filnamnet: hen26.js = HEN26
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "26. Things at Home",
  kod: "HOUSE",
  ord: {
    "shower": { sv: "dusch", bild: e("🚿") },
    "fridge": { sv: "kylskåp", bild: e("🧊") },
    "frying pan": { sv: "stekpanna", bild: e("🍳") },
    "bookshelf": { sv: "bokhylla", bild: e("📚") },
    "loudspeaker": { sv: "högtalare", bild: e("🔊") },
    "armchair": { sv: "fåtölj", bild: e("🛋️") },
    "toilet": { sv: "toalett", bild: e("🚽") },
    "toothbrush": { sv: "tandborste", bild: e("🪥") },
    "lamp": { sv: "lampa", bild: e("💡") },
    "fireplace": { sv: "öppen spis", bild: e("🔥") },
    "tap": { sv: "kran", bild: e("🚰") },
    "chair": { sv: "stol", bild: e("🪑") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "loudspeaker", opts: ["bookshelf", "loudspeaker", "chair"] },
      { type: "listen", word: "armchair", opts: ["bookshelf", "armchair", "tap"] },
      { type: "listen", word: "frying pan", opts: ["loudspeaker", "toilet", "frying pan"] },
      { type: "listen", word: "lamp", opts: ["loudspeaker", "shower", "lamp"] },
      { type: "listen", word: "toothbrush", opts: ["shower", "fireplace", "toothbrush"] },
      { type: "listen", word: "fireplace", opts: ["toothbrush", "tap", "fireplace"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "fridge", opts: ["fridge", "toilet", "toothbrush"] },
      { type: "pick", word: "shower", opts: ["shower", "armchair", "fridge"] },
      { type: "pick", word: "toilet", opts: ["tap", "toothbrush", "toilet"] },
      { type: "pick", word: "tap", opts: ["fridge", "tap", "shower"] },
      { type: "pick", word: "bookshelf", opts: ["chair", "fireplace", "bookshelf"] },
      { type: "pick", word: "chair", opts: ["chair", "toilet", "shower"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "fridge" },
      { type: "letters", word: "tap" },
      { type: "letters", word: "chair" },
      { type: "letters", word: "armchair" },
      { type: "letters", word: "shower" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Mjölken är i kylskåpet.", answer: "The milk is in the fridge.", extra: ["lamp"], pic: "fridge" },
      { type: "sentence", sv: "Mina böcker står i bokhyllan.", answer: "My books are on the bookshelf.", extra: ["is"], pic: "bookshelf" },
      { type: "sentence", sv: "Farfar sitter i fåtöljen.", answer: "Grandpa sits in the armchair.", extra: ["shower"], pic: "armchair" },
      { type: "sentence", sv: "Duschen är bredvid toaletten.", answer: "The shower is next to the toilet.", extra: ["tap"], pic: "shower" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Where is the fireplace?", answer: "It is in the living room.", extra: ["kitchen"], pic: "fireplace" },
      { type: "answer", q: "What does Sam's room have?", answer: "It has a big window.", extra: ["small"] },
      { type: "answer", q: "Where is Mia's toothbrush?", answer: "It is in Sam's bag.", extra: ["toilet"], pic: "toothbrush" },
      { type: "write", word: "lamp" },
      { type: "write", word: "toilet" },
    ] }
  ]
});
}
