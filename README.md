# Havgløtt Bryggedag

Android-app for bryggedagen til Havgløtt Bryggeri. Appen viser bryggearket fra bryggeloggen, med sjekkliste, målinger og tidtakere for mesk og kok. Alarmene legges inn som systemvarsler, så de ringer når telefonen er låst og uten nett.

## Installere

1. Åpne denne lenken på Android-telefonen:
   https://github.com/johannesbjaa/havglott-bryggeri/releases/latest/download/havglott-bryggedag.apk
2. Åpne fila når den er lastet ned. Første gang spør telefonen om Chrome får installere ukjente apper. Si ja.
3. Åpne appen og tillat varsler.
4. Trykk «Test alarm om 10 sekunder», lås telefonen og hør etter.

En ny versjon installeres på samme måte, over den gamle. Det dere har krysset av og målt, blir liggende. Versjonsnummeret står øverst på startsiden, og appen sier fra når det finnes en nyere versjon her.

Appen er mørk som standard. Under «Utseende» nederst på startsiden kan dere velge lys, eller at den følger telefonen.

## Bruke den på bryggedagen

Bryggeloggen kjører på PC-en (repoet `havglott-bryggelogg`), og telefonen når den gjennom Tailscale. Slå på Tailscale på telefonen.

1. I appen: trykk «Hent fra bryggeloggen» og velg batchen. Planlagte batcher ligger der av seg selv.
2. Avkrysning, tidtakere, målinger og notater deles live med bryggeloggen og den andre telefonen (Even bruker bryggedagssiden i nettleseren på iPhone). Uten nett lagres alt i appen og sendes når nettet er tilbake.
3. Adressen til bryggeloggen står nederst på startsiden og kan endres der.

Helt uten nett virker det gamle også: «Last ned bryggedagsfil» på batchen, «Åpne bryggedagsfil» i appen, og «Kopier resultat» tilbake.

## Verktøy

Knappen «Verktøy» på startsiden og øverst i bryggearket åpner kalkulatorene: Brix og SG begge veier, refraktometer under gjæring, hydrometer og temperatur, alkohol, trykk på fat, sukker til flasking, fortynning og slagtemperatur. Trykk på fat og sukker til flasking har en liste med ølstiler som fyller inn vanlig CO₂-mengde for stilen. Korreksjonsfaktoren for refraktometeret hentes fra bryggedagsfila og kan endres der.

## Slik er den bygget

- `web-src/bryggedag-mal.html` er den samme malen som bryggeloggen bruker. Den endres i `havglott-bryggelogg` og kopieres hit med `npm run sync-template` der.
- `web-src/index.html` er startsiden med listen over bryggedager og alarmtesten.
- `web-src/tools.html` er verktøysiden. Formlene er de samme som i bryggeloggen.
- `scripts/build-web.mjs` lager `www/` med `brew.html` og Capacitor-skriptene.
- `android/` er Capacitor-prosjektet. Alarmlyden ligger i `android/app/src/main/res/raw/alarm.wav`.
- GitHub Actions bygger APK-en ved hvert push til `main` og legger den ut som release.

Signeringsnøkkelen ligger i repoet med vilje, slik at nye versjoner kan installeres over de gamle. Appen er bare til eget bruk og ligger ikke på Google Play.
