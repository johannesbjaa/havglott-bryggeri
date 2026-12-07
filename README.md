# Havgløtt Bryggedag

Android-app for Havgløtt Bryggeri. Appen åpner hele bryggeloggen fra PC-en hjemme: oppskrifter, brygg, lager, stilarter, verktøy og bryggedagen. Det er den samme siden som i nettleseren på PC-en og på Evens iPhone. I tillegg gir appen ekte alarmer på bryggedagen. De legges inn som systemvarsler, så de ringer selv om telefonen er låst og uten nett.

## Installere

1. Slå på Tailscale på telefonen.
2. Åpne denne lenken på Android-telefonen:
   https://github.com/johannesbjaa/havglott-bryggeri/releases/latest/download/havglott-bryggedag.apk
3. Åpne fila når den er lastet ned. Første gang spør telefonen om Chrome får installere ukjente apper. Si ja.
4. Åpne appen og tillat varsler.
5. Gå til Profiler → Appen, trykk «Test alarm om 10 sekunder», lås telefonen og hør etter.

En ny versjon installeres på samme måte, over den gamle. Under Profiler → Appen ser dere versjonen og kan sjekke om det finnes en nyere.

## Uten nett

Loggen må åpnes én gang med nett. Etter det åpner den også uten nett, med det den sist hentet. Endringer lagres på telefonen og sendes når nettet er tilbake. Stripa øverst viser hvor mange endringer som venter.

- «Jobb uten nett» i menyen slår av all kontakt med PC-en til du slår den av igjen. Det er nyttig når 5G-en er ustabil i naustet.
- På bryggedagssiden heter den samme bryteren «Uten nett».
- Har telefonen aldri hentet loggen, viser appen en side om å sjekke Tailscale, nettet og PC-en.

Endringer slås sammen felt for felt. Hvis to personer endrer det samme feltet uten nett, gjelder den som sendes sist. Det gjelder også hele lista med målinger på en batch.

## Slik er den bygget

- `capacitor.config.json`: `server.url` peker på bryggeloggen (https://cachyjb.tail4884ff.ts.net). `server.errorPath` er `offline.html`, som vises når loggen ikke kan lastes og det ikke finnes noen lagret kopi.
- Capacitor-skriptene som siden trenger i appen, serveres av bryggeloggen fra `web/app/` (`cap.js` og `native.js`). Etter en oppdatering av pakkene her, kjør `node scripts/sync-app-vendor.mjs` i `havglott-bryggelogg`.
- `native.js` lager alarmkanalen og håndterer tilbakeknappen. Den lagrer også filer (sikkerhetskopi, BeerXML, bryggeark) via delingsmenyen.
- `web-src/bryggedag-mal.html` er den samme malen som bryggeloggen bruker. Den kopieres hit med `npm run sync-template` i `havglott-bryggelogg`.
- `web-src/index.html`, `brew.html` og `tools.html` er den gamle, filbaserte appen. Den bygges fortsatt, fordi testen i `havglott-bryggelogg` (`npm run e2e`) bruker den. Den vises ikke i appen.
- `android/` er Capacitor-prosjektet. Alarmlyden ligger i `android/app/src/main/res/raw/alarm.wav`.
- GitHub Actions bygger APK-en:
  - Et push til `main` gir en vanlig release.
  - Et push til en grein `proeve/...` gir en prøveversjon. Den merkes som prerelease og tilbys ikke som oppdatering.

Signeringsnøkkelen ligger i repoet med vilje, slik at nye versjoner kan installeres over de gamle. Appen er bare til eget bruk og ligger ikke på Google Play.
