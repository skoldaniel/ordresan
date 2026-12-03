// Gjord för Reparationskursen nivå 4, tema 26. Koden är filnamnet: hen26.js = HEN26
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "26. Things at Home",
  kod: "WINDOW",
  ord: {
    "shower": { sv: "dusch", bild: e("🚿") },
    "fridge": { sv: "kylskåp", bild: e("🧊") },
    "frying pan": { sv: "stekpanna", bild: e("🍳") },
    "bookshelf": { sv: "bokhylla", bild: e("📚") },
    "loudspeaker": { sv: "högtalare" },
    "armchair": { sv: "fåtölj", bild: e("🛋️") },
    "toilet": { sv: "toalett", bild: e("🚽") },
    "toothbrush": { sv: "tandborste", bild: e("🦷") },
    "lamp": { sv: "lampa", bild: e("💡") },
    "fireplace": { sv: "öppen spis", bild: e("🔥") },
    "tap": { sv: "kran", bild: e("🚰") },
    "chair": { sv: "stol", bild: e("🪑") },
  },
  stopp: [
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "shower" },
      { type: "intro", word: "fridge" },
      { type: "intro", word: "frying pan" },
      { type: "intro", word: "bookshelf" },
      { type: "intro", word: "loudspeaker" },
      { type: "intro", word: "armchair" },
      { type: "intro", word: "toilet" },
      { type: "intro", word: "toothbrush" },
      { type: "intro", word: "lamp" },
      { type: "intro", word: "fireplace" },
      { type: "intro", word: "tap" },
      { type: "intro", word: "chair" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "fridge", opts: ["loudspeaker", "fridge", "chair"] },
      { type: "pick", word: "shower", opts: ["loudspeaker", "shower", "armchair"] },
      { type: "pick", word: "toilet", opts: ["frying pan", "lamp", "toilet"] },
      { type: "pick", word: "tap", opts: ["tap", "fridge", "lamp"] },
      { type: "pick", word: "bookshelf", opts: ["shower", "fireplace", "bookshelf"] },
      { type: "pick", word: "chair", opts: ["chair", "bookshelf", "shower"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "loudspeaker", opts: ["frying pan", "loudspeaker", "fireplace"] },
      { type: "listen", word: "armchair", opts: ["frying pan", "fridge", "armchair"] },
      { type: "listen", word: "frying pan", opts: ["toilet", "loudspeaker", "frying pan"] },
      { type: "listen", word: "lamp", opts: ["lamp", "armchair", "tap"] },
      { type: "listen", word: "toothbrush", opts: ["fridge", "loudspeaker", "toothbrush"] },
      { type: "listen", word: "fireplace", opts: ["fireplace", "fridge", "chair"] },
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
