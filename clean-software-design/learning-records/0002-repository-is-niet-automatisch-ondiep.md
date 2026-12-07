# Les 1-oefening: verwachtte dat ScoreRepository ondiep was

Bij de oefening van les 1 ging de gebruiker ervan uit dat de oefening een probleem moest aanwijzen, en dat `ScoreRepository` dus te breed en ondiep was. Dat maakte de opdracht verwarrend. Na de uitwerking van stap 1 (de interface als "huurcontract") en stap 2 (de verwijdertest in code uitgeschreven) zei de gebruiker het te snappen: de class is diep, `FileHandler` eronder grotendeels ondiep.

**Evidence**: eigen uitspraak na de uitwerking, 2026-12-07.

**Implications**: diepte is een verhouding (functionaliteit / interface), geen oordeel over "goed of fout". Een groot informeel contract maakt een module niet vanzelf ondiep. In les 2 terugvragen: "Waarom is ScoreRepository diep, ook al is haar contract lang?" Oefeningen niet laten klinken alsof er altijd een fout te vinden is.
