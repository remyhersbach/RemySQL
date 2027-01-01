# Changelog

Alle noemenswaardige wijzigingen in RemySQL staan in dit bestand.

Gebruik per release een kop zoals `## 0.2.4 - 2026-05-31`. Het release-script vult de inhoud vanuit `RELEASE_NOTES.md`.

## 0.2.21 - 2027-01-01

### Beveiliging

- Electron bijgewerkt naar 45.8.3, electron-builder naar 26.18.0 en de MariaDB-driver naar 3.5.6. De npm-audit meldt geen bekende kwetsbaarheden in de vastgelegde dependencyboom.
- Het appvenster draait in de Electron-sandbox. Alleen het hoofdvenster van RemySQL mag opdrachten aan het hoofdproces sturen. De app opent externe links alleen voor GitHub-releases van RemySQL.
- De alleen-lezen-instelling blokkeert ook schrijfacties en eigen SQL in het hoofdproces.
- SSH-verbindingsgegevens worden als afzonderlijke argumenten verwerkt. Bij interactieve SSH op Windows voer je het wachtwoord voortaan zelf in wanneer OpenSSH erom vraagt.

### macOS

- Er zijn aparte DMG’s voor Apple Silicon en Intel. De apps zijn ad-hoc ondertekend. Bij de eerste start kan Gatekeeper om bevestiging vragen.

## 0.2.20 - 2026-11-04

### macOS-installatie

- De app krijgt tijdens het bouwen een geldige ad-hoc handtekening. macOS meldde eerder bij een gedownloade DMG dat RemySQL beschadigd was en naar de prullenmand moest; die melding is weg.
- Gatekeeper vraagt nog wel om bevestiging, want de app is niet genotariseerd. Sleep de app naar Programma's en kies in Systeeminstellingen bij Privacy en beveiliging voor Toch openen, of draai `xattr -dr com.apple.quarantine /Applications/RemySQL.app`.
- Staat er een Developer ID Application-certificaat in de keychain, dan wordt daar gewoon mee ondertekend en slaat de ad-hoc stap zichzelf over.

### Releasescript

- Het script opent de editor alleen nog in een echte terminal, zodat een release vanuit een script of CI niet meer vastloopt op vi.
- Zonder terminal is een expliciete versie verplicht en wordt er niet meer om een bevestiging gevraagd.
- Het versienummer wordt pas verhoogd nadat de release notes klaar zijn, zodat een afgebroken release geen half bijgewerkte package.json achterlaat.

## 0.2.19 - 2026-11-04

### Zoeken in de zijbalk

- Zoeken op verbindingen: met `Cmd+F` (`Ctrl+F` op Windows/Linux) in de zijbalk filter je nu ook de connectielijst, net zoals je binnen een connectie al op tabelnaam kon zoeken.
- Er wordt gezocht op connectienaam en op de gegevens eronder, dus ook op host, poort, gebruiker, databasenaam of SQLite-pad.
- Groepen blijven zichtbaar: een treffer op de groepsnaam toont de hele groep, anders toont de groep alleen de bijpassende connecties. Groepen zonder treffers verdwijnen uit de lijst.
- Zonder treffers verschijnt "Geen resultaten". `Esc` of het kruisje sluit het zoekveld, en het zoekveld wordt gewist bij het wisselen tussen de connectielijst en de tabellijst.
- Tijdens het zoeken staat slepen van connecties uit, zodat je in een gefilterde lijst niet per ongeluk de volgorde of groepering wijzigt.

## 0.2.18 - 2026-10-07

### Thema en tabelbeheer

- De themakeuze bevat nu Licht, Donker en Volg systeemvoorkeuren. Volg systeemvoorkeuren is de standaard voor nieuwe instellingen en past het thema direct aan bij een wijziging van het systeemthema.
- Bestaande expliciete voorkeuren voor Licht of Donker blijven bewaard.
- Het rechtermuisknopmenu op een tabel bevat nu Drop table, met bevestiging voordat de tabel inclusief data en structuur wordt verwijderd. De actie is geblokkeerd voor views en alleen-lezen-connecties.

### CSV-export

- Naast Backup tabel staat nu Exporteer als CSV. De export bevat alle rijen en kolommen met de actieve filters en sortering, zonder de ingestelde weergavelimiet.
- Bij eigen SQL wordt het volledige teruggegeven resultaat geëxporteerd, met behoud van een eventuele expliciete SQL-LIMIT en zonder de query opnieuw uit te voeren.
- Tabelexports worden rechtstreeks naar het bestand geschreven, zodat ook meer dan 5.000 rijen en grote resultaten kunnen worden geëxporteerd. Komma's, aanhalingstekens, regeleinden en Unicode blijven behouden.
- Een mislukte export overschrijft geen bestaand CSV-bestand.

## 0.2.17 - 2026-10-02

### Tabs en filters

- Wisselen tussen tabs toont direct de eerder geladen tabelresultaten, zonder nieuwe databaseaanvraag.
- Na een wijziging van een zoekfilter worden de resultaten van die tab opnieuw geladen.

## 0.2.16 - 2026-09-25

### UI en bediening

- Subtiele zebra-strepen en duidelijkere hover- en selectiestanden in het lichte en donkere thema.
- Een bredere, versleepbare zijbalk die de gekozen breedte onthoudt. De scheiding is ook met het toetsenbord te bedienen; dubbelklik herstelt de standaardbreedte.
- De actieve connectie, database en tabel zijn zichtbaar als breadcrumb. Omgevingsbadges voor Productie, Test en Ontwikkeling worden herkend uit naam of groep en zijn instelbaar per connectie.
- De kop behoudt dezelfde hoogte bij wisselen tussen tabs met en zonder omgevingsbadge.
- Verbindingsstatussen gebruiken grijs voor niet verbonden, groen voor actief en rood bij een mislukte verbinding. Een geslaagde nieuwe poging wist de foutstatus.
- Acties zoals SQL, backup en verversen staan bij elkaar bovenaan. Data, Structuur en kolomzichtbaarheid zijn gegroepeerd bij de tabelheader.
- Knoppen zijn duidelijker herkenbaar en hebben een zichtbare toetsenbordfocus. De filtermodusknoppen heten nu Tekst en Kolom.

### Filters, tabellen en wijzigingen

- Ingevulde filters krijgen een subtiele achtergrondkleur, met een teller voor actieve filters en een knop Wis filters.
- Filters worden automatisch toegepast; meerdere kolomfilters zijn expliciet verbonden met EN. Iedere tab behoudt zijn eigen filters.
- Kolommen zoeken via een subtiel oogje of tweemaal kort Cmd (Ctrl op Windows/Linux), zowel in Data als Structuur. Bij verborgen kolommen toont het oogje het zichtbare aantal, bijvoorbeeld 4/12. Esc of het kruisje toont alle kolommen opnieuw.
- Tabellen openen standaard gesorteerd op primary key aflopend, ook bij samengestelde sleutels. Sorteren gebeurt vóór het toepassen van de rijlimiet.
- De resultaten vermelden wanneer de ingestelde rijlimiet is bereikt, zodat duidelijk is dat er mogelijk meer rijen zijn.
- Naast Opslaan en Annuleren staat het aantal gewijzigde cellen en nieuwe rijen. Na gedeeltelijk opslaan toont de teller alleen de resterende wijzigingen.

### Import en onderhoud

- DBeaver-connecties importeren via het menu of de sidebar, met een instelbaar pad, opgeslagen inloggegevens, SSH-tunnels en een resultaat per connectie.
- Herhaald importeren slaat bestaande connecties over. Connecties met ontbrekende gegevens kunnen na import worden aangevuld.
- Electron bijgewerkt naar 44.4.5, electron-builder naar 26.15.3 en de MariaDB-driver naar 3.5.4; indirecte dependencies bijgewerkt.
- Het ontwikkelscript installeert de Electron-runtime vóór het aanpassen van de appnaam, passend bij de nieuwe installatieprocedure.

## 0.2.15 - 2026-09-25

### UI en bediening

- Subtiele zebra-strepen en duidelijkere hover- en selectiestanden in het lichte en donkere thema.
- Een bredere, versleepbare zijbalk die de gekozen breedte onthoudt. De scheiding is ook met het toetsenbord te bedienen; dubbelklik herstelt de standaardbreedte.
- De actieve connectie, database en tabel zijn zichtbaar als breadcrumb. Omgevingsbadges voor Productie, Test en Ontwikkeling worden herkend uit naam of groep en zijn instelbaar per connectie.
- De kop behoudt dezelfde hoogte bij wisselen tussen tabs met en zonder omgevingsbadge.
- Verbindingsstatussen gebruiken grijs voor niet verbonden, groen voor actief en rood bij een mislukte verbinding. Een geslaagde nieuwe poging wist de foutstatus.
- Acties zoals SQL, backup en verversen staan bij elkaar bovenaan. Data, Structuur en kolomzichtbaarheid zijn gegroepeerd bij de tabelheader.
- Knoppen zijn duidelijker herkenbaar en hebben een zichtbare toetsenbordfocus. De filtermodusknoppen heten nu Tekst en Kolom.

### Filters, tabellen en wijzigingen

- Ingevulde filters krijgen een subtiele achtergrondkleur, met een teller voor actieve filters en een knop Wis filters.
- Filters worden automatisch toegepast; meerdere kolomfilters zijn expliciet verbonden met EN. Iedere tab behoudt zijn eigen filters.
- Kolommen zoeken via een subtiel oogje of tweemaal kort Cmd (Ctrl op Windows/Linux), zowel in Data als Structuur. Bij verborgen kolommen toont het oogje het zichtbare aantal, bijvoorbeeld 4/12. Esc of het kruisje toont alle kolommen opnieuw.
- Tabellen openen standaard gesorteerd op primary key aflopend, ook bij samengestelde sleutels. Sorteren gebeurt vóór het toepassen van de rijlimiet.
- De resultaten vermelden wanneer de ingestelde rijlimiet is bereikt, zodat duidelijk is dat er mogelijk meer rijen zijn.
- Naast Opslaan en Annuleren staat het aantal gewijzigde cellen en nieuwe rijen. Na gedeeltelijk opslaan toont de teller alleen de resterende wijzigingen.

### Import en onderhoud

- DBeaver-connecties importeren via het menu of de sidebar, met een instelbaar pad, opgeslagen inloggegevens, SSH-tunnels en een resultaat per connectie.
- Herhaald importeren slaat bestaande connecties over. Connecties met ontbrekende gegevens kunnen na import worden aangevuld.
- Electron bijgewerkt naar 44.4.5, electron-builder naar 26.15.3 en de MariaDB-driver naar 3.5.4; indirecte dependencies bijgewerkt.
- Het ontwikkelscript installeert de Electron-runtime vóór het aanpassen van de appnaam, passend bij de nieuwe installatieprocedure.

## 0.2.14 - 2026-06-19

### Wijzigingen

## 0.2.13 - 2026-06-19

### Wijzigingen
- Filters verbeterd
- Close button voor alle tabs toegevoegd
- Rechtermuisklik truncate table toegevoegd

## 0.2.12 - 2026-06-10

### Wijzigingen
- Kleine geitjes

## 0.2.11 - 2026-06-10

### Wijzigingen

- RemySQL staat nog maar één actieve app-instance toe, zodat een update/installatie niet per ongeluk meerdere processen tegelijk Keychain-toegang laat vragen.
- Connecties gebruiken een eigen versleutelde datasleutel in memory, zodat Keychain niet opnieuw nodig is bij elke connectie-read of -write.

## 0.2.10 - 2026-06-10

### Wijzigingen

- Connecties worden na de eerste decrypt in het main process gecached, zodat macOS Keychain na een update niet meerdere keren om toegang vraagt.

## 0.2.9 - 2026-06-10

### Wijzigingen

- Kolomfilters hebben nu ook `groter dan` en `kleiner dan`.
- Release notes worden voortaan handmatig beheerd in `RELEASE_NOTES.md`, zodat ze vooraf rustig kunnen worden voorbereid.
- De waardevelden bij `tussen` blijven compacter op een enkele regel, zodat er ruimte is om ook de tweede waarde in te vullen.
- Het release-script leest de GitHub Release-tekst uit `RELEASE_NOTES.md` en vult `{{version}}` en `{{tag}}` automatisch in.
- Het connectieformulier kan nu worden verplaatst, handig als een foutmelding of onderliggende context in de weg staat.
- Fouten bij het opslaan van een connectie verschijnen nu in het formulier zelf, zonder dat ingevulde gegevens verdwijnen.

## 0.2.8 - 2026-06-03

### Wijzigingen

- Tabs hun eigen filters geven.

## 0.2.7 - 2026-06-01

### Wijzigingen

- Meer ruimte gegeven aan de inhoud van filters.

## 0.2.6 - 2026-06-01

### Wijzigingen

## 0.2.5 - 2026-06-01

### Wijzigingen

## 0.2.3 - 2026-05-31

### Wijzigingen

- Changelog-venster bij de eerste start van een nieuwe versie.
- Update-check via GitHub Releases.
- Connection-acties verplaatst naar het contextmenu.
- Multi-row celbewerkingen passen dezelfde waarde toe op dezelfde kolom van alle geselecteerde rijen.
