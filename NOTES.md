# Notes

## Voorkeuren
- Lessen in het Nederlands; vaktermen in het Engels waar dat de standaard is (module, interface, pass-through method).
- Kent C en Python goed. Nieuwe taal (C#) altijd vertalen naar C/Python met een klein stukje code.
- Schat zichzelf in als nog niet zo ver; open-source voorbeelden klein en simpel houden.
- Werkt af en toe; elke les moet los af te ronden zijn.

## Terminologie (aanhouden in elke les)
- Volgt de woordenschat van de `codebase-design` skill: module, interface, implementatie, diepte (diep/ondiep), seam, adapter, leverage, locality. Nog niet geïntroduceerd: seam, adapter, leverage, locality.
- "Verwijdertest" = deletion test.
- Nog geen GLOSSARY: termen pas opnemen als de gebruiker ze correct gebruikt.

## viiz.nl
- Huidige site: ASP.NET MVC in VB (bevestigd door gebruiker, 2026-12-06). Doel: C# Blazor.

## Eigen code als oefenterrein
- `C:\Users\gijsv\Documents\Codam\pac_man` (Python, samen met een teamgenoot). `src/storage/repositories.py`: `FileHandler`, `ConfigRepository`, `ScoreRepository`. Les 1 laat de gebruiker hier de verwijdertest doen.
- `ScoreRepository.load_scores` geeft `tuple[ScoreSchema, str | None]` terug: goed voorbeeld van informele interface, en later van een `X | None`-patroon om te bespreken.

## Plan (losse volgorde, bijstellen op basis van learning records)
1. Diepe modules (les 1)
2. Information hiding en information leakage (Parnas, Ousterhout)
3. Klein open-source voorbeeld lezen met de bril van les 1-2
4. Clean Architecture-lagen en de dependency rule (Microsoft), toegepast op viiz.nl
5. Dependency injection in C# vertaald naar Python
- Volgende les begint met retrieval van les 1 (spacing).
