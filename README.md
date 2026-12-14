# Pràctica d'Escales Cartogràfiques · Geografia 1r d'ESO

Aplicació web interactiva, senzilla i íntegrament en català per practicar les **escales numèriques i gràfiques** a l'aula de Geografia de 1r d'ESO. Pensada per funcionar tant en Chromebooks d'aula com en dispositius mòbils, sense necessitat de servidor ni instal·lació.

> **Enllaç de pràctica (GitHub Pages):** `https://<el-teu-usuari>.github.io/<nom-repositori>/`  
> *(Substitueix aquesta adreça un cop activis GitHub Pages.)*

## Què inclou?

- **24 exercicis variats** distribuïts en 3 nivells de dificultat:
  - **Nivell Novell (8 exercicis):** equivalències directes d'1 cm en metres o quilòmetres, lectura bàsica d'escales gràfiques senzilles i distàncies reals amb enters.
  - **Nivell Intermedi (8 exercicis):** càlcul de distàncies reals amb decimals, càlcul de distàncies al mapa en cm i lectura d'escales gràfiques amb mig segment.
  - **Nivell Avançat (8 exercicis):** càlcul d'escala numèrica (`1:X`), conversió entre escala gràfica i numèrica, i comparació de mapes de detall vs. gran superfície.
- **Escales gràfiques vectorials (SVG)** generades dinàmicament per als exercicis corresponents.
- **Configuració flexible:** pràctica per nivell individual o tanda completa (24 exercicis), amb opció d'ordre aleatori.
- **Correcció adaptada a l'alumnat:** accepta decimals amb coma o punt, separadors de milers, prefixos `1:` duplicats i unitats escrites per error dins la caixa.
- **Revisió detallada:** nota final, desglossament d'encerts per nivell, filtre de preguntes fallades i explicació pas a pas de cada càlcul.

## Estructura d'arxius

```text
.
├── index.html     # Interfície responsiva amb Tailwind CSS (CDN)
├── questions.js   # Banc dels 24 exercicis i explicacions
├── app.js         # Lògica de navegació, SVG dinàmic i correcció
└── README.md      # Documentació del recurs
```

## Ús en local o publicació a GitHub Pages

- **En local:** descarrega la carpeta i obre `index.html` fent doble clic en qualsevol navegador.
- **A GitHub Pages:** puja els arxius a la branca `main` d'un repositori públic i activa **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
