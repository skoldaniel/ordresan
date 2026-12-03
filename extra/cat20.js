// Gjord för Reparationskursen nivå 4, tema 20. Koden är filnamnet: cat20.js = CAT20
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "20. The Shopping List",
  kod: "MONEY",
  ord: {
    "bakery": { sv: "bageri", bild: e("🥐") },
    "butcher's": { sv: "slakteri, chark", bild: e("🔪") },
    "dairy": { sv: "mejeri", bild: e("🐄") },
    "grocer's": { sv: "livsmedelsbutik", bild: e("🛒") },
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
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "bun", opts: ["butter", "bun", "flour"] },
      { type: "listen", word: "grocer's", opts: ["ham", "butter", "grocer's"] },
      { type: "listen", word: "bakery", opts: ["bakery", "dairy", "flour"] },
      { type: "listen", word: "ham", opts: ["ham", "sugar", "dairy"] },
      { type: "listen", word: "cheese", opts: ["bun", "sugar", "cheese"] },
      { type: "listen", word: "butter", opts: ["butter", "butcher's", "grocer's"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "sausage", opts: ["bun", "grocer's", "sausage"] },
      { type: "pick", word: "butcher's", opts: ["butter", "butcher's", "bun"] },
      { type: "pick", word: "bread", opts: ["bread", "cheese", "ham"] },
      { type: "pick", word: "dairy", opts: ["bakery", "butcher's", "dairy"] },
      { type: "pick", word: "flour", opts: ["butcher's", "flour", "cheese"] },
      { type: "pick", word: "sugar", opts: ["sugar", "butcher's", "cheese"] },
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
