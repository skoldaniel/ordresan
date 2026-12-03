# Ordresan

Ett ordspel i stil med Duolingo för elever som behöver tydlighet och repetition. Eleven går en stig med stopp. Varje klart stopp ger en bokstav, och till sist låser eleven upp ett kodord som visas för läraren.

## Filerna

| Fil | Vad den gör | Ändras |
|---|---|---|
| `index.html` | Själva spelet | Sällan |
| `resor.js` | Listan över resor, i ordning | När du lägger till en resa |
| `resor/01-weather.js` … | En resa: ord, bilder, uppgifter, kodord | När du gör nya övningar |
| `resor/MALL.js` | Mall att kopiera för en ny resa | Aldrig |
| `elever.js` | Elever och vilka resor de har | När du får en ny elev |
| `extra/moon3.js` … | Extraövningar som öppnas med en kod | När du gör en extraövning |

## Lägga upp på GitHub (en gång)

1. Skapa ett konto på github.com.
2. Klicka på **New repository**, döp det till `ordresan` och välj **Public**. Klicka på **Create repository**.
3. Klicka på **uploading an existing file**. Dra in **alla filer och mappen `resor`** på en gång och klicka på **Commit changes**.
4. Gå till **Settings → Pages**. Under *Branch* väljer du `main` och `/ (root)` och klickar på **Save**.
5. Efter några minuter finns spelet på `https://DITTNAMN.github.io/ordresan/`.

## Ordningen i en resa

1. **Lär dig orden** – bild, engelskt ord, svenska och uppläsning. Inget rätt eller fel.
2. **Titta och välj** – läsa ordet och koppla till bild.
3. **Lyssna** – känna igen ordet bara genom att höra det.
4. **Bygg ordet** · 5. **Bygg meningen** · 6. **Svara och skriv själv**

Eleven har alltså alltid sett och hört ordet i skrift innan hen ska känna igen det bara genom att lyssna. Kodordet har lika många bokstäver som resan har stopp.

## Lägga till en ny resa

1. Kopiera `resor/MALL.js`, döp om kopian (t.ex. `04-clothes.js`) och fyll i den. Du kan också be Claude göra filen.
2. Lägg till en rad i `resor.js`: `"resor/04-clothes.js"`
3. Lägg till resans `id` hos eleverna i `elever.js` (om de har en egen lista).
4. Ladda upp de ändrade filerna på GitHub (**Add file → Upload files**, samma namn ersätter de gamla).

Elevens länk är densamma, och det eleven redan har klarat ligger kvar.

## Extraövningar med kod

En extraövning är en resa som eleven öppnar genom att skriva en kod. Den används till exempel för träning som är anpassad för en viss elev.

- Lägg filen i mappen `extra/`. **Koden är filnamnet**: `extra/moon3.js` öppnas med koden `MOON3`.
- Filen har samma format som resorna (se `resor/MALL.js`), men den behöver inget `id` och ska **inte** stå i `resor.js`. Index-sidan behöver inte ändras.
- Eleven skriver koden i rutan "Har du en kod?" på startsidan, eller trycker på **Skriv kod** högst upp. Det spelar ingen roll om koden skrivs med stora eller små bokstäver, och mellanslag tas bort.
- Direktlänk till en övning: `https://DITTNAMN.github.io/ordresan/#kod-moon3`
- Extraövningar som eleven har öppnat syns under **Alla resor**, så eleven kan fortsätta där hen slutade.
- Reserv: finns ingen `extra/KOD.js` men en `extra/KOD.html`, öppnas den sidan i stället. Det fungerar bara på GitHub, inte när du öppnar filerna direkt från din dator.
- Använd filnamn med bara små bokstäver och siffror. Välj ett kort ord plus en siffra, och undvik bokstäver som är lätta att blanda ihop (b/d, p/q).

## Elever

- Personlig länk: `https://DITTNAMN.github.io/ordresan/#e1` (länkordet ska skrivas med små bokstäver i `elever.js`, och får inte heta `larare`).
- Utan `#…` väljer eleven sitt namn på startsidan.
- **Lärarvyn** öppnas med `https://DITTNAMN.github.io/ordresan/#larare`. Eleverna ser den aldrig. Där finns varje elevs framsteg, kodorden, framstegskoden och knappen för att börja om. Den visar också fel i resefilerna.
- Framstegen sparas i webbläsaren på den dator där eleven spelar. Öppna därför lärarvyn på elevens dator. Byter eleven dator: skriv av framstegskoden i lärarvyn och läs in den i lärarvyn på den nya datorn.
- Sidan är offentlig. Skriv aldrig elevernas riktiga namn.

## Om något inte fungerar

Spelet visar på skärmen vilken fil som har fel. Vanligast är ett glömt kommatecken eller citattecken. I lärarvyn (`#larare`) visas också ord som används i uppgifter men saknas i ordlistan.
