# RemySQL {{tag}}

## Beveiliging

- Electron bijgewerkt naar 45.8.3, electron-builder naar 26.18.0 en de MariaDB-driver naar 3.5.6. De npm-audit meldt geen bekende kwetsbaarheden in de vastgelegde dependencyboom.
- Het appvenster draait in de Electron-sandbox. Alleen het hoofdvenster van RemySQL mag opdrachten aan het hoofdproces sturen. De app opent externe links alleen voor GitHub-releases van RemySQL.
- De alleen-lezen-instelling blokkeert ook schrijfacties en eigen SQL in het hoofdproces.
- SSH-verbindingsgegevens worden als afzonderlijke argumenten verwerkt. Bij interactieve SSH op Windows voer je het wachtwoord voortaan zelf in wanneer OpenSSH erom vraagt.

## macOS

- Er zijn aparte DMG’s voor Apple Silicon en Intel. De apps zijn ad-hoc ondertekend. Bij de eerste start kan Gatekeeper om bevestiging vragen.
