# Clean Software Design Resources

## Knowledge

- [Video: "A Philosophy of Software Design | John Ousterhout | Talks at Google" (2018)](https://www.youtube.com/watch?v=bmSAYlu0NcY)
  Ousterhout legt zelf deep vs shallow classes en decompositie uit, ± 1 uur. Use for: eerste kennismaking met zijn ideeën; primaire bron van les 1.
- [Book: _A Philosophy of Software Design_ (2nd ed., 2021) by John Ousterhout](https://web.stanford.edu/~ouster/cgi-bin/book.php)
  Kort, helder boek over complexiteit en moduleontwerp. Hfst. 4 _Modules Should Be Deep_, hfst. 7 _Different Layer, Different Abstraction_ (pass-through methods). De 2e editie vergelijkt zijn visie met Robert Martins _Clean Code_; die extra hoofdstukken staan gratis als extract op dezelfde pagina. Use for: de ruggengraat van de cursus.
- [Lecture notes: Ousterhout, CS190 "Modular Design" (Stanford)](https://web.stanford.edu/~ouster/cgi-bin/cs190-spring16/lecture.php?topic=modularDesign)
  Definities van interface (formeel + informeel) en implementatie, thick/thin classes, classitis, information hiding en leakage, Unix I/O als goed voorbeeld. Use for: citeerbare definities.
- [Paper: Parnas, "On the Criteria To Be Used in Decomposing Systems into Modules" (1972)](https://wstomv.win.tue.nl/edu/2ip30/references/criteria_for_modularization.pdf)
  Het oorspronkelijke idee van information hiding: snijd per ontwerpbeslissing die kan veranderen, niet per stap in het stroomschema (KWIC-voorbeeld, twee opdelingen). Gescande PDF van 6 pagina's; de umd.edu-kopie geeft 403. Use for: primaire bron van les 2.
- [Blog: Robert C. Martin, "The Single Responsibility Principle" (2014)](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
  Korte post: SRP betekent "one and only one reason to change", niet "één ding doen". "Gather together the things that change for the same reasons." Use for: de brug tussen Clean Code en Ousterhout (les 3).
- [Docs: Microsoft, "Common web application architectures"](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures)
  Van all-in-one via N-layer naar Clean Architecture in ASP.NET Core: Application Core, Infrastructure, UI; dependencies wijzen naar binnen; interfaces in de core, implementaties in Infrastructure, gekoppeld via DI. Zegt ook dat een monoliet voor veel apps prima is. Use for: de laagstructuur van viiz.nl.
- [Code: eShopOnWeb (dotnet-architecture)](https://github.com/dotnet-architecture/eShopOnWeb)
  Microsofts referentie-app voor Clean Architecture in ASP.NET Core. Use for: zien hoe de lagen er in een echt C#-project uitzien. Nog checken of hij klein genoeg is als eerste leesvoorbeeld.
- [Docs: Microsoft, "Migrate from ASP.NET Framework to ASP.NET Core"](https://learn.microsoft.com/en-us/aspnet/core/migration/fx-to-core/)
  Officiële route van ASP.NET (Framework) MVC naar ASP.NET Core. Voor grote apps adviseert Microsoft een incrementele migratie: een nieuwe Core-app vóór de oude zetten (YARP-proxy) en route voor route overzetten. Use for: de migratiestrategie van viiz.nl.
- [Docs: Microsoft, "Learn to upgrade from ASP.NET MVC, Web API, and Web Forms to ASP.NET Core"](https://learn.microsoft.com/en-us/aspnet/core/migration/fx-to-core/tooling)
  Tooling voor de upgrade (Visual Studio-wizard, Upgrade Assistant). Use for: praktische stappen zodra de migratie begint.

## Wisdom (Communities)

- [Code Review Stack Exchange](https://codereview.stackexchange.com/)
  Q&A-site waar je werkende code plaatst voor een review. Use for: feedback van vreemden op een stuk eigen code (bv. een module uit `pac_man` of viiz.nl).
- [Software Engineering Stack Exchange](https://softwareengineering.stackexchange.com/)
  Vragen over ontwerp en architectuur, niet over bugs. Use for: "waar hoort deze verantwoordelijkheid?"-vragen.
- [Google Group: software-design-book](https://groups.google.com/g/software-design-book)
  Discussiegroep rond Ousterhouts boek. Use for: discussies over diepe modules en zijn ideeën.
- Codam: peer-evaluaties en teamgenoten
  Use for: laten uitleggen waarom een teamgenoot een module anders zou snijden.

## Gaps

- Kleine, goed leesbare open-source codebases als leesvoorbeeld: één in Python, één in C#. Nog zoeken.
- VB.NET naar C#: hulpmiddelen en valkuilen bij het omzetten (viiz.nl is ASP.NET MVC in VB).
- MVC naar Blazor: hoe controllers en views zich verhouden tot Blazor-componenten, en wat dat betekent voor de lagen.
