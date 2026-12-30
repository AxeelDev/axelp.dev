import type { Translations } from "./translations";

// Estonian and German versions of the starter content. demo.ts attaches them, and the translations migration
// was generated from this file, so existing databases get the same text.
export const settingsTranslations: Translations = {
  et: {
    location: "Eesti",
    headline: "Teen veebilehti, veebirakendusi ja mänge.",
    introduction: "Enamasti teen tööd Casfyre'iga, mis on turuplats vabakutseliste palkamiseks. Pean ka hi-strangerit, kus kirjutad ühe juhusliku inimesega kuskilt maailmast. Enne veebilehti tegin paar aastat mänge Unreal Engine'is ja C++-is ning suurema osa oma oskustest õppisin seal.",
    about: "Mulle meeldib matkata, õues olla ja teel pisiasju märgata. Mängin trombooni ja mul on paar väikest lemmiklooma.\n\nRäägin eesti, inglise ja saksa keelt.",
  },
  de: {
    location: "Estland",
    headline: "Ich mache Websites, Web-Apps und Spiele.",
    introduction: "An den meisten Tagen arbeite ich an Casfyre, einem Marktplatz für Freelancer. Außerdem betreibe ich hi-stranger, wo du mit einer zufälligen Person irgendwo auf der Welt schreibst. Vor den Websites habe ich ein paar Jahre lang Spiele mit Unreal Engine und C++ gemacht und dort das meiste gelernt, was ich kann.",
    about: "Ich wandere gern, bin gern draußen und achte unterwegs auf kleine Dinge. Ich spiele Posaune und habe ein paar kleine Haustiere.\n\nIch spreche Estnisch, Englisch und Deutsch.",
  },
};

export const projectTranslations: Record<string, Translations> = {
  casfyre: {
    et: {
      category: "Vabakutseliste turuplats", period: "2026 – praegu",
      summary: "Turuplats vabakutseliste palkamiseks. Enne tellimist saad inimesele kirjutada ja ostja teenustasu ei maksa.",
      thumbnail_alt: "Casfyre'i avaleht suure otsinguga, mis küsib, mida sul vaja teha on",
      gallery_alts: "Teenuse leht müüja, tarneaja ja kolme valitava paketiga\nKõikide kategooriate sirvimine, disainist muusika ja helini\nAbileht, mis selgitab Crafte, Calle ja Casefile'e",
      body: "## Mis see on\n\nCasfyre on Eestis tegutsev vabakutseliste turuplats. Müüjad avaldavad pakette, ostjad postitavad lähteülesandeid ja enne tellimist saab inimesele kirjutada. Ostja teenustasu ei maksa. Kui müüja ei võta tellimust 24 tunni jooksul vastu, saab ostja raha tagasi.\n\n## Casefile'id\n\nIga tellimus saab Casefile'i. Seal on töö ulatus, vahe-etapid, failid, üleandmised, parandused ja otsused, nii et mõlemad pooled saavad järele vaadata, milles kokku lepiti.\n\n## Mis seal sees on\n\nOtsing üle 400 teenuseliigi, sõnumid, pakkumised, maksed ja tõlked. Tellimus võib olla fikseeritud hinnaga, tunnipõhine või etappideks jagatud. See on suurim asi, mille olen teinud, ja töötan selle kallal enamikul päevadel.",
      lessons: "Pane maksereeglid enne koodi kirja. Millal raha võtta, millal tagastada, mis loeb nõustumiseks. Hoian iga otsuse kohta lühikest märget, et kuu aja pärast sama asja üle uuesti mitte vaielda.\nHüdratsiooniviga on tavaliselt vigane HTML. Üks krahh tuli lingist teise lingi sees mobiili päises. Brauser parandas selle enne Reacti laadimist ära ja kaks versiooni ei klappinud.\nTööalased sõnumid ei vaja otspunktkrüpteerimist. Neid peab saama otsida ja vaidluse korral üle vaadata. Kasutasin serveris rangeid ligipääsureegleid ja jätsin ruumi krüpteerimine hiljem lisada.\nMajutuse kolimine on rohkem kui uus juurutuskäsk. Vercelist Cloudflare Workersisse minnes tuli ümber teha ka cron-tööd, saladused ja vahemälu.",
    },
    de: {
      category: "Freelance-Marktplatz", period: "2026 – heute",
      summary: "Ein Marktplatz für Freelancer. Du kannst jemandem schreiben, bevor du bestellst, und Käufer zahlen keine Gebühren.",
      thumbnail_alt: "Die Startseite von Casfyre mit einer großen Suche, die fragt, was du erledigt haben möchtest",
      gallery_alts: "Eine Service-Seite mit dem Verkäufer, der Lieferzeit und drei Paketen zur Auswahl\nAlle Kategorien durchstöbern, von Design bis Musik und Audio\nDie Hilfeseite, die Crafts, Calls und Casefiles erklärt",
      body: "## Was es ist\n\nCasfyre ist ein Freelance-Marktplatz mit Sitz in Estland. Verkäufer veröffentlichen Pakete, Käufer posten Briefings, und du kannst jemandem schreiben, bevor du etwas bestellst. Käufer zahlen keine Gebühren. Nimmt ein Verkäufer eine Bestellung nicht innerhalb von 24 Stunden an, bekommt der Käufer sein Geld zurück.\n\n## Casefiles\n\nJede Bestellung bekommt ein Casefile. Darin stehen Umfang, Meilensteine, Dateien, Lieferungen, Überarbeitungen und Entscheidungen, damit beide Seiten nachsehen können, was vereinbart wurde.\n\n## Was drin ist\n\nEs gibt eine Suche über mehr als 400 Arten von Dienstleistungen, Nachrichten, Angebote, Zahlungen und Übersetzungen. Bestellungen laufen zum Festpreis, nach Stunden oder in Meilensteinen. Es ist das Größte, was ich bisher gemacht habe, und ich arbeite an den meisten Tagen daran.",
      lessons: "Schreib Zahlungsregeln auf, bevor du sie programmierst. Wann abgebucht wird, wann erstattet wird, was als Zustimmung zählt. Ich halte jede Entscheidung kurz fest, damit ich sie einen Monat später nicht noch einmal diskutiere.\nEin Hydration-Fehler ist meistens ungültiges HTML. Ein Absturz kam von einem Link in einem anderen Link im mobilen Header. Der Browser hat das korrigiert, bevor React geladen war, und die beiden Versionen passten nicht zusammen.\nArbeitsnachrichten brauchen keine Ende-zu-Ende-Verschlüsselung. Man muss sie durchsuchen und im Streitfall prüfen können. Ich nutze strenge Zugriffsregeln auf dem Server und habe Platz gelassen, um Verschlüsselung später zu ergänzen.\nEin Hosting-Umzug ist mehr als ein neuer Deploy-Befehl. Beim Wechsel von Vercel zu Cloudflare Workers musste ich auch Cronjobs, Secrets und Caching neu machen.",
    },
  },
  kanto: {
    et: {
      category: "Foorum",
      summary: "Foorum, kus igaüks saab luua kogukonna ja postitada anonüümselt, kui kogukond seda lubab. Praegu pole see võrgus.",
      thumbnail_alt: "Kanto populaarsete teemade voog eri kogukondade lõimedega, käivitatud lokaalselt näidispostitustega",
      gallery_alts: "Lõim vastustega, sorteeritud parimate järgi, anonüümsete ja sisse loginud postitajatega\nKogukondade kataloog, sorteeritud viimase tegevuse järgi",
      body: "## Mis see on\n\nInimesed loovad oma kogukondi, igaühel omad reeglid, sildid, paigutus ja moderaatorid. Teemasid ja vastuseid saab postitada anonüümselt, kui kogukond seda lubab. On hääletamine, mainimised, teavitused, otsesõnumid, jälgimine ja isiklik voog.\n\n## Tegemine\n\nSelleks kulus umbes viis nädalat ja ligi 500 commit'i. Suur osa läks modereerimisele, teadetele, päringupiirangutele, andmete kustutamisele, krüpteeritud sõnumitele, õigustele ja adminipaneelile. Foorumis saab liivakastis majutada ka väikest ühefailist HTML-i, CSS-i ja JavaScripti projekti. Nende nimi on mikrolehed.\n\nPraegu Kanto võrgus ei ole.",
      lessons: "Auditeeri oma koodi varakult. Umbes viie nädala pärast auditeerisin enda oma ja leidsin otsingutulemustest salvestatud XSS-i ning tabelid ilma ridade tasemel turvalisuseta. Parandasin ja testisin mõlemad, aga oleksin pidanud varem vaatama.\nHoia turvaotsused ühes dokumendis. Skriptide nonce'id, päritolu kontrollid, mida töötajad näevad, kui kaua andmeid hoitakse. Enne kirjapanemist otsustasin neid iga nädal uuesti.\nAnonüümne postitus kuulub ikkagi kellelegi. Inimene peab saama oma postituse kustutada ja moderaator sellega tegeleda, ilma et miski avalik seoks postitust kontoga.\nKontrolli dokumentatsiooni nagu koodi. Audit leidis ka kohti, kus dokumentatsioon ütles üht ja kood tegi teist.",
    },
    de: {
      summary: "Ein Forum, in dem jeder eine Community gründen kann. Anonym posten geht, wenn die Community es erlaubt. Gerade ist es offline.",
      thumbnail_alt: "Kantos Trending-Feed mit Threads aus verschiedenen Communities, lokal mit Beispielbeiträgen",
      gallery_alts: "Ein Thread mit Antworten, nach den besten sortiert, mit anonymen und angemeldeten Nutzern\nDas Community-Verzeichnis, nach letzter Aktivität sortiert",
      body: "## Was es ist\n\nLeute gründen eigene Communities, jede mit eigenen Regeln, Tags, Layout und Moderatoren. Threads und Antworten kannst du anonym posten, wo die Community es erlaubt. Es gibt Votes, Erwähnungen, Benachrichtigungen, Direktnachrichten, Follows und einen persönlichen Feed.\n\n## Wie es entstand\n\nEs hat etwa fünf Wochen und fast 500 Commits gebraucht. Viel davon ging in Moderation, Meldungen, Rate Limits, Datenlöschung, verschlüsselte Nachrichten, Berechtigungen und ein Admin-Panel. Man kann im Forum auch ein kleines Projekt aus einer einzigen Datei mit HTML, CSS und JavaScript hosten, in einer Sandbox. Das sind die Micro-Sites.\n\nGerade ist Kanto nicht online.",
      lessons: "Prüf deinen Code früh. Nach etwa fünf Wochen habe ich meinen geprüft und ein gespeichertes XSS in den Suchergebnissen und Tabellen ohne Row-Level-Security gefunden. Beides habe ich behoben und getestet, aber ich hätte früher nachsehen sollen.\nHalte Sicherheitsentscheidungen in einem Dokument fest. Script-Nonces, Origin-Checks, was das Team sehen darf, wie lange Daten bleiben. Vorher habe ich sie jede Woche neu entschieden.\nAnonyme Beiträge gehören trotzdem jemandem. Leute müssen ihre eigenen Beiträge löschen und Moderatoren eingreifen können, ohne dass etwas Öffentliches einen Beitrag mit einem Konto verbindet.\nPrüf die Doku wie Code. Bei der Prüfung fanden sich auch Stellen, an denen die Doku das eine sagte und der Code etwas anderes tat.",
    },
  },
  vaikusruum: {
    et: {
      category: "Kliendi veebileht",
      summary: "Veebileht joogaõpetajale ja muusikule. Ta muudab seal kõike ise, tekstidest tüpograafiani.",
      thumbnail_alt: "Vaikusruumi avaleht, nimi seriifkirjas ja päikesesarnane logo",
      gallery_alts: "Pehme jooga ja gongi leht gongi fotoga\nEratunnid, igaühel kestus ja kontaktilink\nKKK, kus vastused avanevad ükshaaval",
      body: "## Mis see on\n\nVaikusruum on eestikeelne leht kundalini jooga, pehme jooga ja gongiseansside jaoks. Seal on tundide ja eratundide lehed, KKK, kontakti- ja tagasisidevorm ning tutvustusleht.\n\n## Muutmine\n\nLehel on oma adminipaneel. Ta saab seal tekste, fotosid ja tüpograafiat muuta ilma koodi puutumata ja minult küsimata.\n\n## Leidmine\n\nTegelesin ka SEO-ga, et leht tuleks välja, kui keegi otsib seda või õpetajat.",
      lessons: "Otsi väikese soovi taga olevat põhjust. Mõned tekstikastid ei võtnud reavahetusi vastu. Tegin kõigile lehe plokkidele ühe ühise tekstisüsteemi, selle asemel et iga kasti eraldi lappida.\nKuluta aeg toimetajale. Lehte haldav inimene kasutab seda palju rohkem kui mina, nii et tegin selle lihtsaks: klõpsa tekstil, muuda, valmis.\nLoe enne, kui muudad kliendi töötavat lehte. Vaatan kõigepealt, mis seal on, panen kirja, mida valmis tähendab, ja muudan siis asju väikeste sammudena.\nSEO võib olla lihtne. Selged pealkirjad, kirjeldused ja struktureeritud andmed viisid lehe otsingutulemustesse ilma täitelehtedeta.",
    },
    de: {
      category: "Kunden-Website",
      summary: "Eine Website für eine Yogalehrerin und Musikerin. Sie ändert alles selbst, von den Texten bis zur Typografie.",
      thumbnail_alt: "Die Startseite von Vaikusruum mit dem Namen in einer Serifenschrift und dem sonnenartigen Logo",
      gallery_alts: "Die Seite zu sanftem Yoga und Gong mit einem Foto des Gongs\nEinzelstunden, jeweils mit Dauer und Kontaktlink\nDie FAQ, bei der sich die Antworten einzeln öffnen",
      body: "## Was es ist\n\nVaikusruum ist eine estnische Seite für Kundalini-Yoga, sanftes Yoga und Gong-Sessions. Es gibt Seiten zu Kursen und Einzelstunden, eine FAQ, ein Kontakt- und ein Feedbackformular und eine Über-mich-Seite.\n\n## Bearbeiten\n\nDie Seite hat ein eigenes Admin-Panel. Dort kann sie Texte, Fotos und Typografie ändern, ohne Code anzufassen oder mich zu fragen.\n\n## Gefunden werden\n\nIch habe auch an der SEO gearbeitet, damit die Seite auftaucht, wenn jemand nach ihr oder der Lehrerin sucht.",
      lessons: "Such die Ursache hinter einem kleinen Wunsch. Einige Textfelder nahmen keine Zeilenumbrüche an. Ich habe allen Blöcken der Seite ein gemeinsames Textsystem gegeben, statt jedes Feld einzeln zu flicken.\nSteck die Zeit in den Editor. Die Person, die die Seite betreibt, nutzt ihn viel öfter als ich, also ist er einfach: Text anklicken, ändern, fertig.\nErst lesen, dann eine laufende Kundenseite ändern. Ich sehe mir an, was da ist, schreibe auf, was fertig bedeutet, und ändere dann in kleinen Schritten.\nSEO darf einfach sein. Klare Titel, Beschreibungen und strukturierte Daten haben die Seite ohne Füllseiten in die Suchergebnisse gebracht.",
    },
  },
  "the-last-customer": {
    et: {
      category: "Õudusmäng",
      summary: "Ellujäämisõudusmäng Steamis. Töötad öösiti tanklas ja mõned kliendid pole päris inimesed.",
      thumbnail_alt: "Pime tankla öösel mängus The Last Customer, valikuga minna avastama või tööle",
      gallery_alts: "Valik kahe ukse vahel pimedas koridoris\nVannitoa sein, millele on kirjutatud COME HERE\nOstukäru lükkamine mööda hämarat poe vahekäiku",
      body: "## Mäng\n\nTöötad tanklas öövahetustes. Su sõber kaob ja sa otsid teda läbi liminaalsete ruumide ja mõistatuste, mööda asjadest, mis teesklevad kliente. Mäng ilmus Steamis 2024. aasta oktoobris.\n\n## Tegemine\n\nSee oli mu esimene suur projekt ja võttis umbes pool aastat. See on paljudes kohtades konarlik ja teeksin praegu paljut teisiti. Õppisin tegema vaenlasi, mõistatusi, valikuid, menüüsid ja valgustust ning tervet mängu välja laskma.",
      lessons: "Mängu väljalaskmine on omaette töö. Buildid, poeleht, treiler ja Steami ülevaatus õpetasid mulle rohkem kui ükski õpetus.\nPlaneeri süsteemide seosed enne, kui juurde lisad. Lisasin mehaanikaid jooksvalt ja need läksid sassi, mis on suurim põhjus, miks mäng konarlik tundub. Nüüd mõtlen struktuuri enne läbi.\nÕudusmängu kannavad valgus ja tempo. Koos VHS-välimusega tegid need rohkem kui ükski üksik mehaanika.",
    },
    de: {
      category: "Horrorspiel",
      summary: "Ein Survival-Horror-Spiel auf Steam. Du arbeitest nachts an einer Tankstelle, und manche Kunden sind nicht ganz menschlich.",
      thumbnail_alt: "Eine dunkle Tankstelle bei Nacht in The Last Customer, mit der Wahl, sich umzusehen oder zur Arbeit zu gehen",
      gallery_alts: "Die Wahl zwischen zwei Türen in einem dunklen Flur\nEine Badezimmerwand, auf der COME HERE steht\nMit einem Einkaufswagen durch einen düsteren Ladengang",
      body: "## Das Spiel\n\nDu arbeitest Nachtschichten an einer Tankstelle. Dein Freund verschwindet, und du suchst ihn in liminalen Räumen und Rätseln, vorbei an Dingen, die sich als Kunden ausgeben. Es ist im Oktober 2024 auf Steam erschienen.\n\n## Wie es entstand\n\nDas war mein erstes großes Projekt und hat etwa ein halbes Jahr gedauert. Es ist an vielen Stellen rau, und vieles würde ich heute anders machen. Ich habe gelernt, Gegner, Rätsel, Entscheidungen, Menüs und Beleuchtung zu bauen und ein ganzes Spiel zu veröffentlichen.",
      lessons: "Ein Spiel zu veröffentlichen ist eine eigene Arbeit. Builds, Shopseite, Trailer und die Prüfung durch Steam haben mir mehr beigebracht als jedes Tutorial.\nPlane, wie Systeme zusammenhängen, bevor du mehr hinzufügst. Ich habe Mechaniken nebenbei ergänzt, und sie haben sich verheddert. Vor allem deshalb wirkt das Spiel rau. Heute kläre ich zuerst die Struktur.\nLicht und Tempo tragen ein Horrorspiel. Zusammen mit dem VHS-Look haben sie mehr bewirkt als jede einzelne Mechanik.",
    },
  },
  casmine: {
    et: {
      category: "Vokselmäng", period: "2026 – praegu",
      summary: "Vokselitel põhinev ellujäämismäng Xbox 360 Minecrafti eeskujul. See on varajane, seni olen teinud peamiselt mootorit ja maailma.",
      thumbnail_alt: "Klotsiline savann laiade lamedate võradega puudega sinise taeva all",
      gallery_alts: "Kuusemets, genereeritud teisest seemnest\nInventari ja meisterdamise ekraan",
      body: "## Mis see on\n\nCasmine on vokselitel põhinev ellujäämismäng, mida teen Godot's. Tahan, et see tunduks nagu vana Xbox 360 Minecraft: valgus, värvid, menüüd ja jagatud ekraan.\n\n## Kus see praegu on\n\nSee on varajane. Seni on olemas maailma genereerimine, renderdamine, põhiasjad nagu meisterdamine ja mitmikmängu algus. Iga maailm tuleb seemnest, nii et metsad, savannid ja koopad on iga kord erinevad.",
      lessons: "Lukusta oma tööriistade versioonid. Casmine vajab üht kohandatud Godot' buildi koos Voxel Toolsiga. See on lukustatud versiooni ja kontrollsummaga, nii et tulemus on iga kord sama.\nMõõda enne ja pärast muudatust. Hoian võrdlusmaailmu ja salvestustööriista, et võrrelda kaadreid ja kaadriaegu.\nVõrdle päris asjaga. Päris Xbox 360 ekraanipiltide kõrval näen palju kiiremini, mis on valesti, kui ainult oma mängu vaadates.",
    },
    de: {
      category: "Voxel-Spiel", period: "2026 – heute",
      summary: "Ein Voxel-Survival-Spiel nach dem Vorbild von Minecraft auf der Xbox 360. Es ist noch früh, bisher geht es vor allem um Engine und Welt.",
      thumbnail_alt: "Eine klotzige Savanne mit breiten, flachkronigen Bäumen unter blauem Himmel",
      gallery_alts: "Ein Fichtenwald, aus einem anderen Seed generiert\nDer Inventar- und Crafting-Bildschirm",
      body: "## Was es ist\n\nCasmine ist ein Voxel-Survival-Spiel, das ich in Godot mache. Es soll sich anfühlen wie die alte Xbox-360-Edition von Minecraft: das Licht, die Farben, die Menüs und der Splitscreen.\n\n## Wo es gerade steht\n\nEs ist noch früh. Bisher gibt es Weltgenerierung, Rendering, Grundlagen wie Crafting und den Anfang von Multiplayer. Jede Welt entsteht aus einem Seed, also sind die Wälder, Savannen und Höhlen jedes Mal anders.",
      lessons: "Leg die Versionen deiner Werkzeuge fest. Casmine braucht einen angepassten Godot-Build mit Voxel Tools. Er ist per Version und Prüfsumme festgelegt, damit jeder Build gleich wird.\nMiss vor und nach einer Änderung. Ich habe Benchmark-Welten und ein Aufnahme-Tool, um Frames und Frame-Zeiten zu vergleichen.\nVergleich mit dem Original. Neben echten Xbox-360-Screenshots sehe ich viel schneller, was nicht stimmt, als wenn ich nur mein eigenes Spiel anschaue.",
    },
  },
  snaibo: {
    et: {
      category: "Skriptikeel",
      summary: "Väike skriptikeel minu enda välja mõeldud lausetega. .snaibo faile käivitab C++-is kirjutatud parser.",
      thumbnail_alt: "Snaibo koodiredaktor lühikese skriptiga, mis kordab hello worldi",
      gallery_alts: "Käimas olev skript, mille väljund kordub väljundlogis\nUue .snaibo skriptifaili loomine",
      body: "Kirjutasin C++-is tekstiparseri, mis loeb .snaibo faile ja käivitab need. Saan lisada oma lauseid erinevate parameetritega ning skriptide kirjutamiseks ja käivitamiseks on väike koodiredaktor. See on pooleli, aga õpetas mulle, kuidas keelt loetakse ja käivitatakse.",
    },
    de: {
      category: "Skriptsprache",
      summary: "Eine kleine Skriptsprache mit Anweisungen, die ich mir ausgedacht habe. Ein Parser in C++ führt die .snaibo-Dateien aus.",
      thumbnail_alt: "Der Snaibo-Code-Editor mit einem kurzen Skript, das ein Hello World wiederholt",
      gallery_alts: "Ein laufendes Skript, dessen Ausgabe sich im Ausgabeprotokoll wiederholt\nEine neue .snaibo-Skriptdatei anlegen",
      body: "Ich habe einen Textparser in C++ geschrieben, der .snaibo-Dateien liest und ausführt. Ich kann eigene Anweisungen mit verschiedenen Parametern hinzufügen, und es gibt einen kleinen Code-Editor zum Schreiben und Ausführen. Es ist unfertig, hat mir aber gezeigt, wie eine Sprache gelesen und ausgeführt wird.",
    },
  },
  "flappy-vhs": {
    et: {
      category: "Arkaadmäng",
      summary: "Flappy Bird VHS-välimusega, tehtud ühe päevaga.",
      thumbnail_alt: "Väike lind lendamas roheliste torude vahel, kõige peal VHS-filter",
      gallery_alts: "Alguse menüü kolme raskusastmega\nMängu lõpu ekraan punktide ja rekordiga",
      body: "Tegin selle üksi ühe päevaga, et näha, kui palju valmis jõuan. Seal on raskusastmed, rekord ja VHS-filter kõige peal. Mõned tekstuurid ja assetid on Sketchfabist. Ma ei plaani seda jätkata.",
    },
    de: {
      category: "Arcade-Spiel",
      summary: "Flappy Bird im VHS-Look, an einem Tag gemacht.",
      thumbnail_alt: "Ein kleiner Vogel fliegt zwischen grünen Rohren, über allem liegt ein VHS-Filter",
      gallery_alts: "Das Startmenü mit drei Schwierigkeitsstufen\nDer Game-Over-Bildschirm mit Punktestand und Highscore",
      body: "Ich habe das allein an einem Tag gemacht, um zu sehen, wie viel ich schaffe. Es gibt Schwierigkeitsstufen, einen Highscore und einen VHS-Filter über allem. Ein paar Texturen und Assets sind von Sketchfab. Ich habe nicht vor, es weiterzuführen.",
    },
  },
  "invert-nest": {
    et: {
      category: "E-pood",
      summary: "Kohalik e-pood lemmikloomatarvetele, peamiselt selgrootutele. See ei läinud käima ja pole enam võrgus.",
      thumbnail_alt: "Invert Nesti avaleht esiletõstetud lemmikloomatoodetega",
      gallery_alts: "Akvaariumi tooteleht tellimisvormiga\nKahepaiksete terraariumide kategooria leht",
      body: "Invert Nest müüs minu piirkonnas loomatarbeid, peamiselt selgrootutele lemmikloomadele. Sain ise tooteid lisada ja inimesed said neid lehelt tellida. See oli puhas HTML, CSS ja JavaScript. Pood ei läinud nii hästi käima, kui lootsin, nii et see enam ei tööta.",
    },
    de: {
      summary: "Ein lokaler Webshop für Tierbedarf, vor allem für Wirbellose. Er kam nicht an und ist jetzt offline.",
      thumbnail_alt: "Die Startseite von Invert Nest mit hervorgehobenen Tierprodukten",
      gallery_alts: "Eine Produktseite für ein Aquarium mit Bestellformular\nEine Kategorieseite für Amphibien-Terrarien",
      body: "Invert Nest verkaufte Tierbedarf in meiner Gegend, vor allem für wirbellose Haustiere. Ich konnte selbst Produkte hinzufügen, und die Leute konnten sie auf der Seite bestellen. Alles war einfaches HTML, CSS und JavaScript. Der Shop kam nicht so gut an, wie ich gehofft hatte, deshalb läuft er nicht mehr.",
    },
  },
  jeopardy: {
    et: {
      category: "Seltskonnamäng",
      summary: "Jeopardy koos mängulaua redaktoriga. Kirjuta oma küsimused ja mängi võistkondadega.",
      thumbnail_alt: "Jeopardy mängulaud nelja teema ja punktiväärtustega 100-st 500-ni",
      gallery_alts: "Alguse ekraan, kus valid võistkondade arvu\nMängulaualt avatud küsimus",
      body: "Teed sisseehitatud redaktoris mängulaua ja mängid seda siis võistkondadega. Ehitasin selle kõik ühe päevaga. Mängulaudu ei saa veel faili salvestada, nii et selle lisaksin järgmisena.",
    },
    de: {
      category: "Partyspiel",
      summary: "Jeopardy mit eigenem Spielbrett-Editor. Schreib eigene Fragen und spiel sie in Teams.",
      thumbnail_alt: "Ein Jeopardy-Spielbrett mit vier Themen und Punktwerten von 100 bis 500",
      gallery_alts: "Der Startbildschirm, auf dem man die Anzahl der Teams wählt\nEine vom Spielbrett geöffnete Frage",
      body: "Du baust im eingebauten Editor ein Spielbrett und spielst es dann in Teams. Ich habe alles an einem Tag gebaut. Spielbretter lassen sich noch nicht in einer Datei speichern, das käme als Nächstes.",
    },
  },
  "plus-one-speed-per-second": {
    et: {
      category: "Mängu prototüüp",
      summary: "Iga sekundiga lähed natuke kiiremaks. Põhineb Robloxi mängul ja on tehtud erinevate mehaanikate proovimiseks.",
      thumbnail_alt: "Tegelane seisab värviliste uste ees Door of Fortune minimängus",
      gallery_alts: "Alguse ekraan\nJooksmine üle kaardi 400 meetri jooksu minimängust mööda",
      body: "Iga sekundiga saad +1 kiirust. Minimängudes saab võita karikaid, mis annavad veel rohkem kiirust sekundis. See põhineb Robloxi mängul, mis töötab sarnaselt. Tegin selle, et proovida erinevate mehaanikate ehitamist.",
    },
    de: {
      category: "Spielprototyp",
      summary: "Du wirst jede Sekunde ein bisschen schneller. Nach einem Roblox-Spiel, gemacht zum Ausprobieren verschiedener Mechaniken.",
      thumbnail_alt: "Eine Figur steht vor bunten Türen in einem Door-of-Fortune-Minispiel",
      gallery_alts: "Der Startbildschirm\nÜber die Karte rennen, vorbei an einem 400-Meter-Lauf-Minispiel",
      body: "Jede Sekunde bekommst du +1 Geschwindigkeit. In Minispielen kannst du Trophäen gewinnen, die dir noch mehr Geschwindigkeit pro Sekunde geben. Es basiert auf einem Roblox-Spiel, das ähnlich funktioniert. Ich wollte damit verschiedene Mechaniken ausprobieren.",
    },
  },
  "crops-vs-creeps": {
    et: {
      category: "Tornikaitsemäng",
      summary: "Plants vs Zombies kloon, mille tegin nullist lõbu pärast.",
      thumbnail_alt: "Ruuduline roheline muru, kus taimed kaitsevad end koletiste eest",
      gallery_alts: "Raskusastme valimine, taustal kreeka pähkel ja koletis",
      body: "Kaitsed muru taimedega, kui koletised peale tulevad, nagu mängus Plants vs Zombies. Ehitasin selle nullist lõbu pärast, internetist leitud tasuta assetitega.",
    },
    de: {
      category: "Tower Defense",
      summary: "Ein Plants-vs-Zombies-Klon, den ich zum Spaß von Grund auf gebaut habe.",
      thumbnail_alt: "Ein karierter grüner Rasen, auf dem sich Pflanzen gegen Monster verteidigen",
      gallery_alts: "Die Wahl der Schwierigkeit, mit einer Walnuss und einem Monster im Hintergrund",
      body: "Du verteidigst einen Rasen mit Pflanzen gegen anrückende Monster, wie in Plants vs. Zombies. Ich habe es zum Spaß von Grund auf gebaut, mit kostenlosen Assets aus dem Internet.",
    },
  },
  "hi-stranger": {
    et: {
      category: "Anonüümne vestlus", period: "2026 – praegu",
      summary: "Kirjuta ühe juhusliku inimesega kuskilt maailmast. Pole kontot, reklaame ega jälgijaid. Seni on korraga olnud kõige rohkem 217 inimest.",
      thumbnail_alt: "hi-strangeri avaleht suure kirjaga \"Hi, stranger*\" ja värvilise ribaga iga vestlusviisi jaoks",
      gallery_alts: "Last minute vestlus kellegagi Saudi Araabiast, 23 sekundit jäänud otsustamiseks, kas edasi rääkida\nNäidisvestlus kellegagi Jaapanist Osaka ja takoyaki teemal\nKaart 12 riigiga 195-st, kellega on räägitud",
      body: "## Mis see on\n\nhi-stranger viib sind tekstivestluseks kokku ühe juhusliku inimesega. Näed, mis riigist ta on, ja see on kõik. Pole kontot, reklaame ega jälgijaid. Pead olema vähemalt 18.\n\n## Kuidas vestelda\n\n- **Last minute:** 90 sekundit taimeriga. Lõpu poole valite mõlemad salaja, kas rääkida edasi.\n- **New countries:** keegi riigist, kellega sa pole veel rääkinud. Iga riik, kellega räägid, läheb su kaardile.\n- **Nädala mänguviis:** igal nädalal erinev, näiteks Would you rather, Two truths and a lie või Draw and guess. Järgmise üle hääletavad kõik.\n- **Private room:** sina ja keegi, kelle kutsud, ükskõik millises viisis.\n\nKui mõlemad vajutate Stay, saate teineteisele igal ajal kirjutada ja mängida näiteks malet.\n\n## Tegemine\n\nEsimene versioon võttis paar päeva. Pärast seda olen lisanud sõnumite tõlkimise, vestlused, mis elavad üle lehe uuesti laadimise, töölaua moderaatoritele ja 42 keelt.",
      lessons: "Uus versioon ei tohi inimesi välja visata. Varem katkestas iga juurutus kõigi vestlused. Nüüd elavad vestlused katkenud ühenduse üle ja rääkijad jäävad ühendusse.\nTeadete üle otsustagu inimene. Alguses toimisid teated ise. Nüüd ootavad need väikesel töölaual moderaatorit.\nKontrolli päris lehte pärast iga juurutust. Seda teeb skript, sest minu arvutis töötav asi võib 200 inimesega ikkagi katki minna.",
    },
    de: {
      category: "Anonymer Chat", period: "2026 – heute",
      summary: "Schreib mit einer zufälligen Person irgendwo auf der Welt. Kein Konto, keine Werbung, keine Tracker. Bisher waren höchstens 217 Leute gleichzeitig online.",
      thumbnail_alt: "Die Startseite von hi-stranger mit einem großen \"Hi, stranger*\" und einem farbigen Streifen für jede Art zu chatten",
      gallery_alts: "Ein Last-minute-Chat mit jemandem aus Saudi-Arabien, noch 23 Sekunden, um zu entscheiden, ob man weiterredet\nEin Beispielchat mit jemandem aus Japan über Osaka und Takoyaki\nDie Karte mit 12 von 195 Ländern, mit denen schon gesprochen wurde",
      body: "## Was es ist\n\nhi-stranger verbindet dich mit einer zufälligen Person für einen Textchat. Du siehst, aus welchem Land sie kommt, und das war's. Kein Konto, keine Werbung, keine Tracker. Du musst mindestens 18 sein.\n\n## So kannst du chatten\n\n- **Last minute:** 90 Sekunden mit Timer. Gegen Ende wählt ihr beide heimlich, ob ihr weiterredet.\n- **New countries:** jemand aus einem Land, mit dem du noch nicht gesprochen hast. Jedes Land, mit dem du sprichst, kommt auf deine Karte.\n- **Der Wochenmodus:** jede Woche ein anderer, zum Beispiel Would you rather, Two truths and a lie oder Draw and guess. Über den nächsten stimmen alle ab.\n- **Private room:** du und jemand, den du einlädst, in jedem Modus.\n\nWenn ihr beide auf Stay tippt, könnt ihr euch jederzeit schreiben und zum Beispiel Schach spielen.\n\n## Wie es entstand\n\nDie erste Version hat ein paar Tage gedauert. Seitdem sind die Übersetzung von Nachrichten, Chats, die ein Neuladen überstehen, ein Dashboard für Moderatoren und 42 Sprachen dazugekommen.",
      lessons: "Eine neue Version darf niemanden rauswerfen. Früher hat jeder Deploy alle mitten im Chat getrennt. Jetzt überstehen Chats eine verlorene Verbindung, und wer gerade redet, bleibt verbunden.\nÜber Meldungen entscheidet ein Mensch. Am Anfang haben Meldungen selbst gehandelt. Jetzt warten sie auf einem kleinen Dashboard auf einen Moderator.\nPrüf die Live-Seite nach jedem Deploy. Das macht ein Skript, denn was auf meinem Rechner läuft, kann mit 200 Leuten trotzdem scheitern.",
    },
  },
  "birthday-funland": {
    et: {
      category: "Õudusmäng",
      summary: "Esimeses isikus õudusmäng PS1 välimusega, tehtud 30 päevaga. On su 7. sünnipäev ja pallimeres on kloun.",
      thumbnail_alt: "Birthday Funlandi sissepääs öösel, kloun seisab ukseavas",
      gallery_alts: "Mängusaal masinate rea ja seinaääres olevate kraanamasinatega\nSünnipäevalaud just siis, kui isa küsib, kas muusika jäi seisma\nÜks väikestest mängudest, mida saab mänguautomaatidel mängida",
      body: "## Mäng\n\nMängid Timothyt, kes sai just 7. Pere viib su Funlandi kooki sööma ja mängusaali mängima. Siis lähevad uksed lukku ja pallimerest ronib välja kloun.\n\nSa ei saa temaga võidelda, seega pead peitu minema, vaikselt olema ja asju viskama, et ta mujalt otsiks. Kui ta su kätte saab, viib ta sinu asemel kellegi su perest. Välja saab 5 viisil ja lõppe on 8. Mäng on itch.io-s tasuta.\n\n## Tegemine\n\nSee oli 30 päeva projekt, tehtud koos Big Bearded Studiosega. Rag juhib stuudiot ja ehitas mängu koos minuga, Dawn kirjutas loo ja Devan tegi veebidisaini.\n\nMängitavuse, kaardid ja mõistatused tegime Ragiga kahe peale. Lisaks tegin mina menüüd ja kasutajaliidese, 14 väikest mängu mänguautomaatidele, vahestseenid, lõpud ja treileri.",
      lessons: "Peitumine peab tunduma aus. Varem leidis kloun mu laua alt üles isegi siis, kui jõudsin sinna enne, kui ta tuppa tuli. Nüüd leiab ta su ainult siis, kui on samas toas ja näeb sind peitu minemas.\nLihtne väljapääs teeb mängu lühikeseks. Alguses sai põgeneda ühe ööga. Nüüd on iga päästmine omaette väike mõistatus ja vajalikud esemed pole alati samas kohas.\nLase teistel varakult mängida. Meil oli 8 testijat ja üht neist lükkas kapiuks vahesse, kust ta enam välja ei saanud.",
    },
    de: {
      category: "Horrorspiel",
      summary: "Ein Horrorspiel aus der Ego-Perspektive im PS1-Look, in 30 Tagen gemacht. Es ist dein 7. Geburtstag, und im Bällebad ist ein Clown.",
      thumbnail_alt: "Der Eingang von Birthday Funland bei Nacht, der Clown steht in der Tür",
      gallery_alts: "Die Spielhalle mit einer Reihe Automaten und Greifautomaten an der Wand\nDer Geburtstagstisch, genau als Papa fragt, ob die Musik gerade aufgehört hat\nEins der kleinen Spiele, die man an den Automaten spielen kann",
      body: "## Das Spiel\n\nDu spielst Timothy, der gerade 7 geworden ist. Deine Familie nimmt dich mit ins Funland, um Kuchen zu essen und in der Spielhalle zu spielen. Dann gehen die Türen zu, und ein Clown klettert aus dem Bällebad.\n\nDu kannst nicht gegen ihn kämpfen. Du musst dich verstecken, leise sein und Dinge werfen, damit er woanders sucht. Wenn er dich fängt, nimmt er stattdessen jemanden aus deiner Familie mit. Es gibt 5 Wege nach draußen und 8 Enden. Das Spiel ist kostenlos auf itch.io.\n\n## Wie es entstand\n\nDas war ein 30-Tage-Projekt mit Big Bearded Studios. Rag leitet das Studio und hat das Spiel mit mir gebaut, Dawn hat die Geschichte geschrieben und Devan hat das Webdesign gemacht.\n\nGameplay, Level und Rätsel haben Rag und ich zusammen gemacht. Von mir sind außerdem die Menüs und die Oberfläche, die 14 kleinen Spiele an den Automaten, die Zwischensequenzen, die Enden und der Trailer.",
      lessons: "Verstecken muss sich fair anfühlen. Früher hat mich der Clown unter einem Tisch gefunden, auch wenn ich schon vor ihm im Raum war. Jetzt findet er dich nur, wenn er im selben Raum ist und sieht, wie du dich versteckst.\nEin leichter Weg nach draußen macht das Spiel kurz. Am Anfang konnte man in einer Nacht entkommen. Jetzt ist jede Rettung ein eigenes kleines Rätsel, und die Gegenstände liegen nicht immer am selben Ort.\nLass andere früh spielen. Wir hatten 8 Tester, und eine Spindtür hat einen davon in eine Lücke geschoben, aus der es keinen Weg mehr gab.",
    },
  },
};

export const postTranslations: Record<string, Translations> = {
  "a-place-for-project-notes": {
    et: {
      title: "Koht projektimärkmetele", excerpt: "Mida ma teen, mida otsustasin ja mida õppisin.",
      body: "See on näidispostitus, et saaksid kirjutiste osa proovida enne andmebaasi ühendamist. Asenda see toimetajas oma sõnadega.\n\n## Mõned asjad, mida see koht mahutada saab\n\n- Edusammud käimasoleva projektiga\n- Huvitav probleem ja kuidas sa selle lahendasid\n- Midagi, mida proovisid ja mis ei töötanud\n\nSaad kasutada **Markdowni**, lisada linke, kirjutada koodi ja lisada pilte.\n\n```ts\nconst smallThings = [\"build\", \"notice\", \"improve\"];\n```\n\nPostitus võib jääda mustandiks, kuni oled valmis selle avaldama.",
    },
    de: {
      title: "Ein Ort für Projektnotizen", excerpt: "Was ich mache, was ich entschieden und was ich gelernt habe.",
      body: "Das ist ein Beispielbeitrag, damit du den Bereich für Texte ausprobieren kannst, bevor du eine Datenbank verbindest. Ersetze ihn im Editor durch deine eigenen Worte.\n\n## Ein paar Dinge, die hier Platz finden können\n\n- Fortschritte an einem laufenden Projekt\n- Ein interessantes Problem und wie du es gelöst hast\n- Etwas, das du ausprobiert hast und das nicht funktioniert hat\n\nDu kannst **Markdown** verwenden, Links einfügen, Code schreiben und Bilder einbinden.\n\n```ts\nconst smallThings = [\"build\", \"notice\", \"improve\"];\n```\n\nEin Beitrag kann ein Entwurf bleiben, bis du bereit bist, ihn zu veröffentlichen.",
    },
  },
  "notes-from-the-workbench": {
    et: {
      title: "Märkmeid töölaualt", excerpt: "Teine näidispostitus, lühemate uudiste jaoks.",
      body: "See on veel üks näidispostitus. See näitab, kuidas lühike märge pikema artikli kõrval välja näeb.\n\n> Asenda need näidispostitused oma kirjutistega ja avalda need, kui need on valmis.",
    },
    de: {
      title: "Notizen von der Werkbank", excerpt: "Ein zweiter Beispielbeitrag für kürzere Updates.",
      body: "Das ist ein weiterer Beispielbeitrag. Er zeigt, wie eine kurze Notiz neben einem längeren Artikel aussieht.\n\n> Ersetze diese Beispielbeiträge durch deine eigenen Texte und veröffentliche sie, wenn sie fertig sind.",
    },
  },
};

// Keyed by the English group label.
export const groupTranslations: Record<string, Translations> = {
  "Building for the web": { et: { label: "Veebi ehitamine", description: "Millega enamik mu veebilehti ja rakendusi on tehtud." }, de: { label: "Bauen fürs Web", description: "Womit die meisten meiner Websites und Apps gemacht sind." } },
  "Data and accounts": { et: { label: "Andmed ja kontod", description: "Andmebaasid, failid ja sisselogimine." }, de: { label: "Daten und Konten", description: "Datenbanken, Speicher und Anmeldung." } },
  "Shipping it": { et: { label: "Väljalaskmine", description: "Majutus, maksed, e-kirjad ja Android." }, de: { label: "Ausliefern", description: "Hosting, Zahlungen, E-Mails und Android." } },
  "Keeping it working": { et: { label: "Töös hoidmine", description: "Testid ja kontrollid, mis jooksevad enne väljalaset." }, de: { label: "Am Laufen halten", description: "Tests und Checks, die vor einem Release laufen." } },
  "Making games": { et: { label: "Mängude tegemine", description: "Millega olen oma mängud teinud." }, de: { label: "Spiele machen", description: "Womit ich meine Spiele gemacht habe." } },
  "Where I write code": { et: { label: "Kus ma koodi kirjutan", description: "Mu redaktor ja tehisaru tööriistad, mida selle kõrval kasutan." }, de: { label: "Wo ich Code schreibe", description: "Mein Editor und die KI-Tools, die ich dazu nutze." } },
  "Every day": { et: { label: "Iga päev", description: "Enamikul päevadel lahti." }, de: { label: "Jeden Tag", description: "An den meisten Tagen offen." } },
};

// Keyed by tool name.
export const toolTranslations: Record<string, Translations> = Object.fromEntries(([
  ["Next.js", "Casfyre, hi-stranger, Vaikusruum ja see leht", "Casfyre, hi-stranger, Vaikusruum und diese Seite"],
  ["React", "Iga liides, mida ehitan", "Jede Oberfläche, die ich baue"],
  ["TypeScript", "Iga veebiprojekt", "Jedes Webprojekt"],
  ["Astro", "Kanto serveris renderdatud lehed", "Kantos serverseitig gerenderte Seiten"],
  ["Tailwind CSS", "Stiilid Casfyre'is ja Kantos", "Styling in Casfyre und Kanto"],
  ["Zod", "Iga vormi ja API sisendi kontrollimine", "Prüft jedes Formular und jede API-Eingabe"],
  ["Supabase", "Andmebaas, sisselogimine ja failid enamikus mu projektides", "Datenbank, Anmeldung und Speicher für die meisten meiner Projekte"],
  ["PostgreSQL", "Andmebaas enamiku mu projektide taga, ridade tasemel turvalisusega", "Die Datenbank hinter den meisten meiner Projekte, mit Row-Level-Security"],
  ["Drizzle", "Kanto skeem ja migratsioonid", "Kantos Schema und Migrationen"],
  ["Better Auth", "Kanto kontod ja sessioonid", "Kantos Konten und Sessions"],
  ["Cloudflare Workers", "Siin töötavad Casfyre, hi-stranger ja see leht", "Hier laufen Casfyre, hi-stranger und diese Seite"],
  ["Vercel", "Kanto ja Vaikusruum", "Kanto und Vaikusruum"],
  ["Stripe", "Casfyre'i maksed ja müüjate väljamaksed", "Casfyres Zahlungen und Auszahlungen an Verkäufer"],
  ["Resend", "E-kirjad Casfyre'ist, Kantost ja Vaikusruumist", "E-Mails von Casfyre, Kanto und Vaikusruum"],
  ["Capacitor", "Kanto pakkimine Androidi rakenduseks", "Kanto als Android-App verpacken"],
  ["Playwright", "Otsast lõpuni testid Casfyre'ile ja Vaikusruumile", "End-to-End-Tests für Casfyre und Vaikusruum"],
  ["Vitest", "Ühiktestid Vaikusruumis", "Unit-Tests in Vaikusruum"],
  ["Oxlint", "Kiire lintimine Casfyre'is", "Schnelles Linting in Casfyre"],
  ["GitHub Actions", "Kontrollid iga pushi peale", "Checks bei jedem Push"],
  ["Unreal Engine", "The Last Customer ja enamik mu vanemaid mänge", "The Last Customer und die meisten meiner älteren Spiele"],
  ["C++", "Mänguloogika ja Snaibo", "Gameplay-Code und Snaibo"],
  ["Godot", "Casmine, kohandatud buildil koos Voxel Toolsiga", "Casmine, auf einem eigenen Build mit Voxel Tools"],
  ["Rider", "C++ ja Unreali jaoks", "Für C++ und Unreal"],
  ["Zed", "Minu koodiredaktor", "Mein Code-Editor"],
  ["Claude Code", "Paarisprogrammeerimine ja ülevaatused enne väljalaset", "Pair-Programming und Reviews vor einem Release"],
  ["Codex", "Teine arvamus suuremate muudatuste kohta", "Eine zweite Meinung zu größeren Änderungen"],
  ["Git", "Versioonihaldus", "Versionsverwaltung"],
  ["GitHub", "Repositooriumid", "Repositories"],
  ["macOS", "MacBook Airil", "Auf einem MacBook Air"],
  ["ChatGPT", "Teine arvamus", "Zweite Meinungen"],
] as const).map(([name, et, de]) => [name, { et: { notes: et }, de: { notes: de } }]));
