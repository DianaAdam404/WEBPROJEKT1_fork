# Feladatkezelő REST API

Egyszerű **Node.js + Express** alapú példaalkalmazás feladatok (todo elemek) kezeléséhez.

> **Megjegyzés:** Ez a dokumentáció egy mintaprojektet mutat be, és a GitHub Flavored Markdown (GFM) leggyakoribb elemeit használja.

## Tartalomjegyzék

- [Funkciók](#funkciók)
- [Telepítés és indítás](#telepítés-és-indítás)
- [API végpontok](#api-végpontok)
- [Fejlesztési teendők](#fejlesztési-teendők)

## Funkciók

* Új feladatok létrehozása és listázása
* Állapot módosítása (`pending`, `in_progress`, `done`)
* Egységes JSON hibaüzenetek és HTTP státuszkódok

## Telepítés és indítás

1. Klónozd a repozitóriumot:
   ```bash
   git clone [https://example.com/feladatkezelo-api.git](https://example.com/feladatkezelo-api.git)
   cd feladatkezelo-api