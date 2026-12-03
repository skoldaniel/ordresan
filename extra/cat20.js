// Gjord för Reparationskursen nivå 4, tema 20. Koden är filnamnet: cat20.js = CAT20
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "20. The Shopping List",
  kod: "BASKET",
  ord: {
    "bakery": { sv: "bageri", bild: e("🥐") },
    "butcher's": { sv: "slakteri, chark", bild: e("🔪"), uttal: "the butcher's" },
    "dairy": { sv: "mejeri", bild: e("🐄") },
    "grocer's": { sv: "livsmedelsbutik", bild: e("🛒"), uttal: "the grocer's" },
    "bread": { sv: "bröd", bild: e("🍞") },
    "bun": { sv: "bulle", bild: e("🥯") },
    "sausage": { sv: "korv", bild: e("🌭") },
    "ham": { sv: "skinka", bild: e("🍖") },
    "cheese": { sv: "ost", bild: e("🧀") },
    "butter": { sv: "smör", bild: e("🧈") },
    "flour": { sv: "mjöl", bild: e("🌾") },
    "sugar": { sv: "socker", bild: e("🍬") },
  },
  stopp: [
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "bakery" },
      { type: "intro", word: "butcher's" },
      { type: "intro", word: "dairy" },
      { type: "intro", word: "grocer's" },
      { type: "intro", word: "bread" },
      { type: "intro", word: "bun" },
      { type: "intro", word: "sausage" },
      { type: "intro", word: "ham" },
      { type: "intro", word: "cheese" },
      { type: "intro", word: "butter" },
      { type: "intro", word: "flour" },
      { type: "intro", word: "sugar" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "sausage", opts: ["butter", "sausage", "flour"] },
      { type: "pick", word: "butcher's", opts: ["cheese", "butcher's", "sugar"] },
      { type: "pick", word: "bread", opts: ["butcher's", "bread", "cheese"] },
      { type: "pick", word: "dairy", opts: ["bread", "butcher's", "dairy"] },
      { type: "pick", word: "flour", opts: ["butcher's", "flour", "bakery"] },
      { type: "pick", word: "sugar", opts: ["bun", "dairy", "sugar"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "bun", opts: ["sugar", "bun", "ham"] },
      { type: "listen", word: "grocer's", opts: ["dairy", "bakery", "grocer's"] },
      { type: "listen", word: "bakery", opts: ["sugar", "bakery", "sausage"] },
      { type: "listen", word: "ham", opts: ["ham", "sugar", "bun"] },
      { type: "listen", word: "cheese", opts: ["ham", "cheese", "bun"] },
      { type: "listen", word: "butter", opts: ["butter", "grocer's", "ham"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "flour" },
      { type: "letters", word: "dairy" },
      { type: "letters", word: "bakery" },
      { type: "letters", word: "ham" },
      { type: "letters", word: "sugar" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Jag köper bröd på bageriet.", answer: "I buy bread at the bakery.", extra: ["ham"], pic: "bread" },
      { type: "sentence", sv: "Slaktaren säljer korv.", answer: "The butcher sells sausages.", extra: ["bread"], pic: "sausage" },
      { type: "sentence", sv: "Osten är i kylskåpet.", answer: "The cheese is in the fridge.", extra: ["butter"], pic: "cheese" },
      { type: "sentence", sv: "Mamma köper lite smör.", answer: "Mum buys some butter.", extra: ["sugar"], pic: "butter" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "Where does Sam buy bread?", answer: "He buys bread at the bakery.", extra: ["dairy"], pic: "bread" },
      { type: "answer", q: "Where does Sam wait with his bag?", answer: "He waits at the bus stop.", extra: ["bakery"] },
      { type: "answer", q: "What does Sam forget?", answer: "He forgets the sugar.", extra: ["cheese"], pic: "sugar" },
      { type: "write", word: "bun" },
      { type: "write", word: "bread" },
    ] }
  ]
});
}
