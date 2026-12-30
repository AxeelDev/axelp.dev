import "server-only";
import type { Locale } from "./config";

// Interface text for the public site. The editor stays in English.
const en = {
  meta: { title: "Axel, developer", description: "Axel makes websites, web apps and games in Estonia.", projects: "Projects", projectsDescription: "Websites, web apps and games by Axel.", writing: "Writing", uses: "Uses", projectNotFound: "Project not found", postNotFound: "Post not found" },
  nav: { home: "Axel, home", main: "Main navigation", work: "Work", writing: "Writing", uses: "Tools", language: "Language" },
  theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme", change: "Change colour theme" },
  shell: { skip: "Skip to content", call: "I read every message. {em}", callEm: "Say hi.", callNote: "About work, a project or anything on this site.", localTime: "{location}, {time}", timeLabel: "Local time", colophon: "Next.js, Supabase & Cloudflare.", editor: "Editor" },
  home: { greeting: "Hi, I’m {name}", seeWork: "See what I’ve made", getInTouch: "Get in touch", madeTitle: "Things I’ve made", allProjects: "All projects", smallerOne: "+ 1 smaller thing", smallerOther: "+ {count} smaller things", smallerNote: "One-day builds, experiments and practice projects", writingTitle: "Writing", allWriting: "All writing", toolsTitle: "Tools I use", fullList: "All tools", aboutTitle: "Outside work" },
  projects: {
    title: "Things I’ve made", intro: "The bigger projects are first, and the smaller ones are below.",
    smallerTitle: "Smaller things", empty: "There are no published projects yet.", readMore: "Read more", onSteam: "On Steam", watch: "Watch it", visit: "Visit", source: "Source",
    builtWith: "Built with", back: "Projects", status: "Status", whatItIs: "What it is", when: "When", links: "Links", steam: "Steam", video: "Video",
    learned: "What I learned", next: "Next project", placeholderArt: "A contour map standing in for a {title} screenshot",
    statuses: { active: "In progress", experiment: "Experiment", archived: "Finished" },
  },
  try: {
    title: "Try my projects", intro: "These are all online, so you can open one and use it.", description: "Projects by Axel that you can open and use right now.",
    open: "Open {title}", steam: "See it on Steam", about: "About it", closed: "Not open right now", closedIntro: "Retired projects, and ones that aren’t ready yet.",
    states: { active: "Not ready yet", experiment: "Experiment", archived: "Retired" }, home: "Axel’s site", say: "Message me", link: "Try the ones that are online", empty: "Nothing is online right now.",
  },
  gallery: { viewFull: "View full size: {alt}", more: "More screenshots", viewer: "Screenshot viewer", previous: "Previous screenshot", next: "Next screenshot", close: "Close" },
  blog: { title: "Writing", intro: "Notes on what I’m making and what I’ve learned.", pages: "Blog pages", newer: "← Newer", older: "Older →", back: "All writing", empty: "Nothing here yet.", draft: "Draft", readingTime: "{n} min read" },
  uses: { title: "Tools I use", intro: "What I make websites and games with.", empty: "No tools here yet." },
  contact: {
    message: "Message", placeholder: "Write your message", email: "Your email", send: "Send", sending: "Sending…", thanks: "Thanks, I got it. I’ll write back by email.",
    needEmail: "Add an email address so I can reply.", needMessage: "Write a message first.", tooLong: "Keep it under 5000 characters.", checkForm: "Check the form and try again.",
    rateLimited: "That’s too many messages in a row. Wait a bit and try again.", demo: "The form isn’t connected to a database in demo mode.", failed: "Your message wasn’t sent. Try again in a minute.",
  },
  loading: "Loading page",
  notFound: { title: "Page not found", text: "Check the address, or go back to the homepage.", back: "Go to the homepage" },
};
export type Dictionary = typeof en;

const et: Dictionary = {
  meta: { title: "Axel, arendaja", description: "Axel teeb Eestis veebilehti, veebirakendusi ja mänge.", projects: "Projektid", projectsDescription: "Axeli veebilehed, veebirakendused ja mängud.", writing: "Kirjutised", uses: "Tööriistad", projectNotFound: "Projekti ei leitud", postNotFound: "Postitust ei leitud" },
  nav: { home: "Axel, avaleht", main: "Peamenüü", work: "Tööd", writing: "Kirjutised", uses: "Tööriistad", language: "Keel" },
  theme: { toLight: "Lülitu heledale teemale", toDark: "Lülitu tumedale teemale", change: "Muuda värviteemat" },
  shell: { skip: "Liigu sisu juurde", call: "Loen iga sõnumit. {em}", callEm: "Kirjuta julgelt.", callNote: "Töö, mõne projekti või ükskõik mille kohta siin lehel.", localTime: "{location}, kell {time}", timeLabel: "Kohalik aeg", colophon: "Next.js, Supabase & Cloudflare.", editor: "Toimetaja" },
  home: { greeting: "Tere, mina olen {name}", seeWork: "Vaata, mida olen teinud", getInTouch: "Võta ühendust", madeTitle: "Asjad, mida olen teinud", allProjects: "Kõik projektid", smallerOne: "+ 1 väiksem asi", smallerOther: "+ {count} väiksemat asja", smallerNote: "Ühe päeva projektid, katsetused ja harjutused", writingTitle: "Kirjutised", allWriting: "Kõik kirjutised", toolsTitle: "Tööriistad, mida kasutan", fullList: "Kõik tööriistad", aboutTitle: "Väljaspool tööd" },
  projects: {
    title: "Asjad, mida olen teinud", intro: "Suuremad projektid on eespool ja väiksemad allpool.",
    smallerTitle: "Väiksemad asjad", empty: "Avaldatud projekte veel pole.", readMore: "Loe edasi", onSteam: "Steamis", watch: "Vaata", visit: "Külasta", source: "Lähtekood",
    builtWith: "Tehtud kasutades", back: "Projektid", status: "Staatus", whatItIs: "Mis see on", when: "Millal", links: "Lingid", steam: "Steam", video: "Video",
    learned: "Mida ma õppisin", next: "Järgmine projekt", placeholderArt: "Kontuurkaart projekti {title} ekraanipildi asemel",
    statuses: { active: "Töös", experiment: "Katsetus", archived: "Lõpetatud" },
  },
  try: {
    title: "Proovi mu projekte", intro: "Need on kõik võrgus, nii et võid mõne avada ja seda kasutada.", description: "Axeli projektid, mida saad kohe avada ja kasutada.",
    open: "Ava {title}", steam: "Vaata Steamis", about: "Loe lähemalt", closed: "Praegu pole avatud", closedIntro: "Lõpetatud projektid ja need, mis pole veel valmis.",
    states: { active: "Pole veel valmis", experiment: "Katsetus", archived: "Lõpetatud" }, home: "Axeli leht", say: "Kirjuta mulle", link: "Proovi neid, mis on võrgus", empty: "Praegu pole midagi võrgus.",
  },
  gallery: { viewFull: "Vaata täissuuruses: {alt}", more: "Veel ekraanipilte", viewer: "Ekraanipiltide vaatur", previous: "Eelmine ekraanipilt", next: "Järgmine ekraanipilt", close: "Sulge" },
  blog: { title: "Kirjutised", intro: "Märkmed sellest, mida teen ja mida olen õppinud.", pages: "Kirjutiste lehed", newer: "← Uuemad", older: "Vanemad →", back: "Kõik kirjutised", empty: "Siin pole veel midagi.", draft: "Mustand", readingTime: "{n} min lugemist" },
  uses: { title: "Tööriistad, mida kasutan", intro: "Millega ma veebilehti ja mänge teen.", empty: "Siin pole veel ühtegi tööriista." },
  contact: {
    message: "Sõnum", placeholder: "Kirjuta oma sõnum", email: "Sinu e-post", send: "Saada", sending: "Saadan…", thanks: "Aitäh, sain kätte. Vastan sulle e-postiga.",
    needEmail: "Lisa e-posti aadress, et saaksin vastata.", needMessage: "Kirjuta enne sõnum.", tooLong: "Hoia see alla 5000 tähemärgi.", checkForm: "Kontrolli vormi ja proovi uuesti.",
    rateLimited: "Liiga palju sõnumeid järjest. Oota natuke ja proovi uuesti.", demo: "Demorežiimis pole vorm andmebaasiga ühendatud.", failed: "Sõnumit ei saadetud. Proovi minuti pärast uuesti.",
  },
  loading: "Lehte laaditakse",
  notFound: { title: "Lehte ei leitud", text: "Kontrolli aadressi või mine tagasi avalehele.", back: "Avalehele" },
};

const de: Dictionary = {
  meta: { title: "Axel, Entwickler", description: "Axel macht in Estland Websites, Web-Apps und Spiele.", projects: "Projekte", projectsDescription: "Websites, Web-Apps und Spiele von Axel.", writing: "Notizen", uses: "Werkzeuge", projectNotFound: "Projekt nicht gefunden", postNotFound: "Beitrag nicht gefunden" },
  nav: { home: "Axel, Startseite", main: "Hauptnavigation", work: "Arbeiten", writing: "Notizen", uses: "Werkzeuge", language: "Sprache" },
  theme: { toLight: "Zum hellen Design wechseln", toDark: "Zum dunklen Design wechseln", change: "Farbschema ändern" },
  shell: { skip: "Zum Inhalt springen", call: "Ich lese jede Nachricht. {em}", callEm: "Schreib einfach.", callNote: "Über Arbeit, ein Projekt oder irgendetwas auf dieser Seite.", localTime: "{location}, {time} Uhr", timeLabel: "Ortszeit", colophon: "Next.js, Supabase & Cloudflare.", editor: "Editor" },
  home: { greeting: "Hi, ich bin {name}", seeWork: "Sieh dir an, was ich gemacht habe", getInTouch: "Schreib mir", madeTitle: "Was ich gemacht habe", allProjects: "Alle Projekte", smallerOne: "+ 1 kleineres Projekt", smallerOther: "+ {count} kleinere Projekte", smallerNote: "Ein-Tages-Projekte, Experimente und Übungen", writingTitle: "Notizen", allWriting: "Alle Notizen", toolsTitle: "Werkzeuge, die ich nutze", fullList: "Alle Werkzeuge", aboutTitle: "Neben der Arbeit" },
  projects: {
    title: "Was ich gemacht habe", intro: "Die größeren Projekte stehen oben, die kleineren darunter.",
    smallerTitle: "Kleinere Projekte", empty: "Noch keine veröffentlichten Projekte.", readMore: "Weiterlesen", onSteam: "Auf Steam", watch: "Ansehen", visit: "Besuchen", source: "Quellcode",
    builtWith: "Gebaut mit", back: "Projekte", status: "Status", whatItIs: "Was es ist", when: "Wann", links: "Links", steam: "Steam", video: "Video",
    learned: "Was ich gelernt habe", next: "Nächstes Projekt", placeholderArt: "Eine Höhenlinienkarte anstelle eines Screenshots von {title}",
    statuses: { active: "In Arbeit", experiment: "Experiment", archived: "Abgeschlossen" },
  },
  try: {
    title: "Probier meine Projekte aus", intro: "Sie sind alle online, du kannst also eins öffnen und benutzen.", description: "Projekte von Axel, die du jetzt öffnen und benutzen kannst.",
    open: "{title} öffnen", steam: "Auf Steam ansehen", about: "Mehr dazu", closed: "Gerade nicht offen", closedIntro: "Eingestellte Projekte und solche, die noch nicht fertig sind.",
    states: { active: "Noch nicht fertig", experiment: "Experiment", archived: "Eingestellt" }, home: "Axels Seite", say: "Schreib mir", link: "Probier die aus, die online sind", empty: "Gerade ist nichts online.",
  },
  gallery: { viewFull: "In voller Größe ansehen: {alt}", more: "Weitere Screenshots", viewer: "Screenshot-Ansicht", previous: "Vorheriger Screenshot", next: "Nächster Screenshot", close: "Schließen" },
  blog: { title: "Notizen", intro: "Was ich gerade mache und was ich gelernt habe.", pages: "Seiten", newer: "← Neuere", older: "Ältere →", back: "Alle Notizen", empty: "Hier ist noch nichts.", draft: "Entwurf", readingTime: "{n} Min. Lesezeit" },
  uses: { title: "Werkzeuge, die ich nutze", intro: "Womit ich Websites und Spiele mache.", empty: "Hier sind noch keine Werkzeuge." },
  contact: {
    message: "Nachricht", placeholder: "Schreib deine Nachricht", email: "Deine E-Mail", send: "Senden", sending: "Wird gesendet…", thanks: "Danke, ist angekommen. Ich antworte dir per E-Mail.",
    needEmail: "Gib eine E-Mail-Adresse an, damit ich antworten kann.", needMessage: "Schreib zuerst eine Nachricht.", tooLong: "Bitte unter 5000 Zeichen bleiben.", checkForm: "Prüf das Formular und versuch es noch einmal.",
    rateLimited: "Das waren zu viele Nachrichten hintereinander. Warte kurz und versuch es noch einmal.", demo: "Im Demo-Modus ist das Formular nicht mit einer Datenbank verbunden.", failed: "Deine Nachricht wurde nicht gesendet. Versuch es in einer Minute noch einmal.",
  },
  loading: "Seite wird geladen",
  notFound: { title: "Seite nicht gefunden", text: "Prüf die Adresse oder geh zurück zur Startseite.", back: "Zur Startseite" },
};

export const dictionaries: Record<Locale, Dictionary> = { en, et, de };
