// Gjord för Reparationskursen nivå 4, tema 30. Koden är filnamnet: tiger30.js = TIGER30
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "30. Oregelbundna verb",
  kod: "STORY",
  ord: {
    "went": { sv: "gick, åkte", bild: e("🚶") },
    "saw": { sv: "såg", bild: e("👀") },
    "took": { sv: "tog", bild: e("🤲") },
    "gave": { sv: "gav", bild: e("🎁") },
    "came": { sv: "kom", bild: e("👋") },
    "found": { sv: "hittade", bild: e("🔍") },
    "bought": { sv: "köpte", bild: e("🛒") },
    "broke": { sv: "hade sönder", bild: e("💔") },
    "forgot": { sv: "glömde", bild: e("🤔") },
    "began": { sv: "började", bild: e("▶️") },
    "brought": { sv: "tog med", bild: e("🎒") },
    "thought": { sv: "tänkte, trodde", bild: e("💭") },
  },
  stopp: [
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "saw", opts: ["began", "broke", "saw"] },
      { type: "listen", word: "found", opts: ["found", "began", "saw"] },
      { type: "listen", word: "bought", opts: ["bought", "came", "found"] },
      { type: "listen", word: "brought", opts: ["forgot", "broke", "brought"] },
      { type: "listen", word: "broke", opts: ["broke", "brought", "forgot"] },
      { type: "listen", word: "thought", opts: ["thought", "came", "brought"] },
    ] },
    { title: "Titta och välj", sv: "Vilket ord passar?", tasks: [
      { type: "pick", word: "took", opts: ["came", "found", "took"] },
      { type: "pick", word: "gave", opts: ["gave", "began", "saw"] },
      { type: "pick", word: "went", opts: ["gave", "began", "went"] },
      { type: "pick", word: "began", opts: ["forgot", "broke", "began"] },
      { type: "pick", word: "came", opts: ["broke", "came", "brought"] },
      { type: "pick", word: "forgot", opts: ["saw", "forgot", "broke"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "found" },
      { type: "letters", word: "took" },
      { type: "letters", word: "came" },
      { type: "letters", word: "went" },
      { type: "letters", word: "broke" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Igår gick jag på bio.", answer: "Yesterday I went to the cinema.", extra: ["go"], pic: "went" },
      { type: "sentence", sv: "Pappa köpte en ny telefon.", answer: "Dad bought a new phone.", extra: ["buy"], pic: "bought" },
      { type: "sentence", sv: "Filmen började klockan sju.", answer: "The film began at seven.", extra: ["begin"], pic: "began" },
      { type: "sentence", sv: "Jag har glömt mina nycklar.", answer: "I have forgotten my keys.", extra: ["forgot"] },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "What did Sam forget?", answer: "He forgot his lunch.", extra: ["forget"], pic: "forgot" },
      { type: "answer", q: "Who gave Sam a sandwich?", answer: "Mia gave him a sandwich.", extra: ["give"], pic: "gave" },
      { type: "answer", q: "Where did Sam go after school?", answer: "He went to the shop.", extra: ["go"], pic: "went" },
      { type: "write", word: "saw" },
      { type: "write", word: "gave" },
    ] }
  ]
});
}
