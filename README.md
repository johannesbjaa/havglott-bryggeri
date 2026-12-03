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

1. I bryggeloggen: åpne batchen og trykk «Last ned bryggedagsfil».
2. I appen: trykk «Åpne bryggedagsfil» og velg fila fra Nedlastinger.
3. Når dere er ferdige: trykk «Kopier resultat» eller «Del resultat», og lim det inn på batchen i bryggeloggen.

## Verktøy

Knappen «Verktøy» på startsiden og øverst i bryggearket åpner kalkulatorene: Brix og SG begge veier, refraktometer under gjæring, hydrometer og temperatur, alkohol, trykk på fat, sukker til flasking, fortynning og slagtemperatur. Trykk på fat og sukker til flasking har en liste med ølstiler som fyller inn vanlig CO₂-mengde for stilen. Korreksjonsfaktoren for refraktometeret hentes fra bryggedagsfila og kan endres der.

## Slik er den bygget

- `web-src/bryggedag-mal.html` er den samme malen som bryggeloggen bruker for bryggedagsfila. Endres malen der, må den kopieres hit også.
- `web-src/index.html` er startsiden med listen over bryggedager og alarmtesten.
- `web-src/tools.html` er verktøysiden. Formlene er de samme som i bryggeloggen.
- `scripts/build-web.mjs` lager `www/` med `brew.html` og Capacitor-skriptene.
- `android/` er Capacitor-prosjektet. Alarmlyden ligger i `android/app/src/main/res/raw/alarm.wav`.
- GitHub Actions bygger APK-en ved hvert push til `main` og legger den ut som release.

Signeringsnøkkelen ligger i repoet med vilje, slik at nye versjoner kan installeres over de gamle. Appen er bare til eget bruk og ligger ikke på Google Play.
