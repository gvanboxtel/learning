# Notes

## Voorkeuren
- Lessen in het Nederlands; vaktermen in het Engels waar dat de standaard is (module, interface, pass-through method).
- Kent C en Python goed. Nieuwe taal (C#) altijd vertalen naar C/Python met een klein stukje code.
- Schat zichzelf in als nog niet zo ver; open-source voorbeelden klein en simpel houden.
- Werkt af en toe; elke les moet los af te ronden zijn.

## Terminologie (aanhouden in elke les)
- Volgt de woordenschat van de `codebase-design` skill: module, interface, implementatie, diepte (diep/ondiep), seam, adapter, leverage, locality. Nog niet geïntroduceerd: seam, adapter, leverage, locality. Les 2 introduceerde information hiding en information leakage (Parnas, Ousterhout).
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
3. Samen of apart: God Class vs samenvoegen (Ousterhout hfst. 9, Martin SRP). Ingevoegd na de vraag van de gebruiker over God Classes (learning record 0003).
4. Klein open-source voorbeeld lezen met de bril van les 1-3
5. Clean Architecture-lagen en de dependency rule (Microsoft), toegepast op viiz.nl
6. Dependency injection in C# vertaald naar Python
- Les 2 begon met retrieval van les 1. Les 3 begon met retrieval van les 2 (en één vraag uit les 1). Les 4 begint met retrieval van les 3 (toets: "moet het andere mee?") en één vraag uit les 2.
- Les 2-oefening: beslissing "lijst is gesorteerd" in pac_man. Plekken: `schemas.py` add_score (sorteert), `repositories.py` is_high_score (gaat uit van `[-1]` = laagste), `ui/menu.py:606` (sorteert opnieuw). Parnas' "Improvement in Circular Shift Module" is dezelfde les.
- Les 3-oefening: `Game` in `pac_man/src/core/game.py` (velden r. 86-112). Groepen: warnings, cheat-invoer, naam-invoer, state machine. Kern: `_resume_state` wordt gedeeld door warnings én cheats (en de state machine), dus een `WarningQueue` kan timer+wachtrij bevatten, maar de state-overgangen horen bij `Game`. Naam- en cheat-invoer: herhaald patroon (tekstbuffer met backspace en maximum), maar andere regels (alleen letters, 3 tekens vs 30). Geen fout forceren: "laten zoals het is" mag.
