// Gjord för Reparationskursen nivå 4, tema 28. Koden är filnamnet: wolf28.js = WOLF28
{
const e = c => '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="51" font-size="46" text-anchor="middle">' + c + '</text></svg>';
ORDRESAN.add({
  titel: "28. Play, Played, Played",
  kod: "MOVING",
  ord: {
    "opened": { sv: "öppnade", bild: e("🚪") },
    "closed": { sv: "stängde", bild: e("🔒") },
    "cleaned": { sv: "städade", bild: e("🧽") },
    "collected": { sv: "samlade", bild: e("🐚") },
    "jumped": { sv: "hoppade", bild: e("🦘") },
    "visited": { sv: "besökte", bild: e("🏡") },
    "carried": { sv: "bar", bild: e("📦") },
    "hurried": { sv: "skyndade", bild: e("⏩") },
    "kissed": { sv: "pussade", bild: e("💋") },
    "shopped": { sv: "handlade", bild: e("🛍️") },
    "landed": { sv: "landade", bild: e("🛬") },
    "moved": { sv: "flyttade", bild: e("🚚") },
  },
  stopp: [
    { title: "Lär dig orden", sv: "Titta, lyssna och säg orden", tasks: [
      { type: "intro", word: "opened" },
      { type: "intro", word: "closed" },
      { type: "intro", word: "cleaned" },
      { type: "intro", word: "collected" },
      { type: "intro", word: "jumped" },
      { type: "intro", word: "visited" },
      { type: "intro", word: "carried" },
      { type: "intro", word: "hurried" },
      { type: "intro", word: "kissed" },
      { type: "intro", word: "shopped" },
      { type: "intro", word: "landed" },
      { type: "intro", word: "moved" },
    ] },
    { title: "Titta och välj", sv: "Läs och välj rätt ord", tasks: [
      { type: "pick", word: "moved", opts: ["moved", "collected", "opened"] },
      { type: "pick", word: "collected", opts: ["closed", "collected", "moved"] },
      { type: "pick", word: "landed", opts: ["cleaned", "shopped", "landed"] },
      { type: "pick", word: "kissed", opts: ["landed", "collected", "kissed"] },
      { type: "pick", word: "cleaned", opts: ["cleaned", "jumped", "collected"] },
      { type: "pick", word: "closed", opts: ["carried", "collected", "closed"] },
    ] },
    { title: "Lyssna", sv: "Hör ordet och välj", tasks: [
      { type: "listen", word: "carried", opts: ["hurried", "carried", "closed"] },
      { type: "listen", word: "shopped", opts: ["shopped", "closed", "visited"] },
      { type: "listen", word: "opened", opts: ["opened", "hurried", "shopped"] },
      { type: "listen", word: "jumped", opts: ["hurried", "visited", "jumped"] },
      { type: "listen", word: "hurried", opts: ["hurried", "collected", "cleaned"] },
      { type: "listen", word: "visited", opts: ["hurried", "visited", "shopped"] },
    ] },
    { title: "Bygg ordet", sv: "Sätt bokstäverna i rätt ordning", tasks: [
      { type: "letters", word: "landed" },
      { type: "letters", word: "moved" },
      { type: "letters", word: "closed" },
      { type: "letters", word: "kissed" },
      { type: "letters", word: "cleaned" },
    ] },
    { title: "Bygg meningen", sv: "Från svenska till engelska", tasks: [
      { type: "sentence", sv: "Jag öppnade fönstret.", answer: "I opened the window.", extra: ["open"], pic: "opened" },
      { type: "sentence", sv: "Planet landade på Arlanda.", answer: "The plane landed at Arlanda.", extra: ["land"], pic: "landed" },
      { type: "sentence", sv: "Vi besökte mormor i söndags.", answer: "We visited Grandma last Sunday.", extra: ["visit"], pic: "visited" },
      { type: "sentence", sv: "Hon har städat sitt rum.", answer: "She has cleaned her room.", extra: ["have"], pic: "cleaned" },
    ] },
    { title: "Svara på frågan", sv: "Svara och skriv själv", tasks: [
      { type: "answer", q: "What did Sam and Mia carry?", answer: "They carried boxes.", extra: ["carry"], pic: "carried" },
      { type: "answer", q: "Who cleaned the old kitchen?", answer: "Mum cleaned the old kitchen.", extra: ["clean"], pic: "cleaned" },
      { type: "answer", q: "Who did the family visit in the evening?", answer: "They visited Grandma.", extra: ["visit"], pic: "visited" },
      { type: "write", word: "opened" },
      { type: "write", word: "jumped" },
    ] }
  ]
});
}
