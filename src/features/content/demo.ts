import type { Post, Project, SiteSettings, Tool, ToolGroup } from "./types";
import { groupTranslations, postTranslations, projectTranslations, settingsTranslations, toolTranslations } from "./demo.translations";

const timestamps = { created_at: "2026-09-26T12:00:00Z", updated_at: "2026-09-26T12:00:00Z" };
export const demoSettings: SiteSettings = {
  ...timestamps, id: 1, name: "Axel Püss", first_name: "Axel", location: "Estonia",
  headline: "I make websites, web apps and games.",
  introduction: "Most days I work on Casfyre, a marketplace for hiring freelancers. I also run hi-stranger, where you text one random person somewhere in the world. Before websites I spent a few years making games in Unreal Engine and C++, and I learned most of what I know there.",
  about: "I like hiking, being outside and noticing small things on the way. I play the trombone and have a couple of small pets.\n\nI speak Estonian, English and German.",
  github_url: "https://github.com/AxeelDev/", twitter_url: "https://x.com/axeeeeeel__", translations: settingsTranslations,
};

type ProjectInput = Pick<Project, "slug" | "title" | "summary" | "body" | "category" | "status" | "listing" | "period" | "stack"> & Partial<Pick<Project, "thumbnail_url" | "thumbnail_alt" | "website_url" | "source_url" | "featured" | "gallery" | "lessons" | "sort_order">>;
const projectInputs: ProjectInput[] = [
  {
    slug: "casfyre", lessons: "Write payment rules down before coding them. When to charge, when to refund, what counts as agreeing. I keep a short note for each decision, so I don't argue it again a month later.\nA hydration error is usually invalid HTML. One crash came from a link inside another link in the mobile header. The browser fixed it before React loaded, so the two versions didn't match.\nWork messages don't need end-to-end encryption. They have to be searchable, and someone has to be able to review them in a dispute. I used strict access rules on the server and left room to add encryption later.\nMoving hosts is more than a new deploy command. Going from Vercel to Cloudflare Workers also meant redoing cron jobs, secrets and caching.",
    gallery: [{ src: "/projects/casfyre-2.jpg", alt: "A service page with the seller, delivery time and three packages to choose from" }, { src: "/projects/casfyre-3.jpg", alt: "Browsing every category, from design to music and audio" }, { src: "/projects/casfyre-4.jpg", alt: "The help page explaining Crafts, Calls and Casefiles" }],
    title: "Casfyre", category: "Freelance marketplace", status: "active", listing: "selected", period: "2026 – now", featured: true,
    summary: "A marketplace for hiring freelancers. You can message someone before you order, and there are no buyer fees.",
    thumbnail_url: "/projects/casfyre.jpg", thumbnail_alt: "The Casfyre homepage, with a large search asking what you need done",
    website_url: "https://www.casfyre.com/", stack: ["Next.js", "Supabase", "Stripe", "Cloudflare"],
    body: "## What it is\n\nCasfyre is a freelance marketplace based in Estonia. Sellers publish packages, buyers post briefs, and you can message someone before you order anything. There are no buyer fees. If a seller doesn't accept an order within 24 hours, the buyer gets their money back.\n\n## Casefiles\n\nEvery order gets a Casefile. It holds the scope, milestones, files, deliveries, revisions and decisions, so both sides can look up what was agreed.\n\n## What's in it\n\nThere's search across more than 400 kinds of services, messages, offers, payments and translations. Orders can be fixed-price, hourly or split into milestones. It's the biggest thing I've made, and I work on it most days.",
  },
  {
    slug: "kanto", lessons: "Audit your code early. After about five weeks I audited mine and found a stored XSS in the search results and tables without row-level security. I fixed and tested both, but I should have looked sooner.\nKeep security decisions in one document. Script nonces, origin checks, what staff can see, how long data is kept. Before I wrote them down, I was deciding them again every week.\nAnonymous posts still belong to someone. People have to be able to delete their own posts and moderators have to act on them, without anything public linking a post to an account.\nCheck the docs like code. The audit also found places where the docs said one thing and the code did another.",
    gallery: [{ src: "/projects/kanto-2.jpg", alt: "A thread with replies, sorted by best, with anonymous and signed-in posters" }, { src: "/projects/kanto-3.jpg", alt: "The community directory, sorted by recent activity" }],
    title: "Kanto", category: "Forum", status: "archived", listing: "selected", period: "2026",
    summary: "A forum where anyone can start a community, and you can post anonymously if the community allows it. It's offline now.",
    thumbnail_url: "/projects/kanto.jpg", thumbnail_alt: "Kanto's trending feed with threads from different communities, running locally with sample posts",
    stack: ["Astro", "React", "Drizzle", "Postgres", "Better Auth"],
    body: "## What it is\n\nPeople make their own communities, each with its own rules, tags, layout and moderators. You can post threads and replies anonymously where the community allows it. There are votes, mentions, notifications, direct messages, follows and a personal feed.\n\n## Making it\n\nIt took about five weeks and close to 500 commits. A lot of that went into moderation, reports, rate limits, data deletion, encrypted messages, permissions and an admin panel. You can also host a small one-file HTML, CSS and JavaScript project on the forum, in a sandbox. Those are called micro-sites.\n\nKanto isn't online at the moment.",
  },
  {
    slug: "vaikusruum", lessons: "Look for the cause behind a small request. Some text boxes wouldn't take new lines. I gave every block on the site one shared text system instead of patching each box.\nSpend the time on the editor. The person running the site uses it far more than I do, so I made it simple: click a text, change it, done.\nRead before you change a live client site. I look at what's there first, write down what finished means, then change things in small steps.\nSEO can stay simple. Clear titles, descriptions and structured data got the site into search results without any filler pages.",
    gallery: [{ src: "/projects/vaikusruum-2.jpg", alt: "The soft yoga and gong page, with a photo of the gong" }, { src: "/projects/vaikusruum-3.jpg", alt: "Private lessons, each with its length and a contact link" }, { src: "/projects/vaikusruum-4.jpg", alt: "The FAQ, with answers that open one at a time" }],
    title: "Vaikusruum", category: "Client website", status: "active", listing: "selected", period: "2026",
    summary: "A website for a yoga teacher and musician. She edits all of it herself, from the texts to the typography.",
    thumbnail_url: "/projects/vaikusruum.jpg", thumbnail_alt: "The Vaikusruum homepage, with the name in a serif and the sun-like logo",
    website_url: "https://vaikusruum.ee/", source_url: "https://github.com/AxeelDev/Vaikusruum", stack: ["Next.js", "Supabase", "Vercel"],
    body: "## What it is\n\nVaikusruum is an Estonian site for kundalini yoga, soft yoga and gong sessions. It has pages for classes and private lessons, an FAQ, contact and feedback forms, and an about page.\n\n## Editing it\n\nThe site has its own admin panel. She can change the texts, photos and typography there without touching code or asking me.\n\n## Finding it\n\nI also worked on SEO, so the site comes up when people search for it or for the teacher.",
  },
  {
    slug: "the-last-customer", lessons: "Releasing a game is work of its own. Builds, the store page, the trailer and Steam's review taught me more than any tutorial.\nPlan how systems connect before adding more. I added mechanics as I went and they got tangled, which is most of why the game feels rough. Now I work out the structure first.\nLighting and pacing carry a horror game. Together with the VHS look, they did more than any single mechanic.",
    gallery: [{ src: "/projects/the-last-customer-2.jpg", alt: "A choice between two doors in a dark hallway" }, { src: "/projects/the-last-customer-3.jpg", alt: "A bathroom wall with COME HERE written on it" }, { src: "/projects/the-last-customer-4.jpg", alt: "Pushing a shopping cart down a dim store aisle" }],
    title: "The Last Customer", category: "Horror game", status: "archived", listing: "selected", period: "2024",
    summary: "A survival horror game on Steam. You work nights at a gas station, and some of the customers aren't quite human.",
    thumbnail_url: "/projects/the-last-customer.jpg", thumbnail_alt: "A dark gas station at night in The Last Customer, with the choice to explore or go to work",
    website_url: "https://store.steampowered.com/app/3249630/The_Last_Customer", stack: ["Unreal Engine 5"],
    body: "## The game\n\nYou work night shifts at a gas station. Your friend goes missing, and you look for him through liminal spaces and puzzles, past things that pretend to be customers. It came out on Steam in October 2024.\n\n## Making it\n\nThis was my first big project and it took about half a year. It's rough in a lot of places, and I'd do much of it differently now. I learned to make enemies, puzzles, choices, menus and lighting, and to release a whole game.",
  },
  {
    slug: "casmine", lessons: "Lock the version of your tools. Casmine needs one custom Godot build with Voxel Tools. It's locked by version and checksum, so it builds the same way every time.\nMeasure before and after a change. I keep benchmark worlds and a capture tool, so I can compare frames and frame times.\nCompare with the real thing. Next to actual Xbox 360 screenshots, I see what's off much faster than by looking at my own game.",
    thumbnail_url: "/projects/casmine.jpg", thumbnail_alt: "A blocky savanna with wide, flat-topped trees under a blue sky", gallery: [{ src: "/projects/casmine-2.jpg", alt: "A spruce forest, generated from a different seed" }, { src: "/projects/casmine-3.jpg", alt: "The inventory and crafting screen" }],
    title: "Casmine", category: "Voxel game", status: "active", listing: "small", period: "2026 – now",
    summary: "A voxel survival game modelled on Minecraft for the Xbox 360. It's early, so most of the work so far is the engine and the world.",
    stack: ["Godot", "Voxel Tools"],
    body: "## What it is\n\nCasmine is a voxel survival game I'm making in Godot. I want it to feel like the old Xbox 360 edition of Minecraft: the light, the colours, the menus and the split screen.\n\n## Where it is now\n\nIt's early. So far there's world generation, rendering, basics like crafting, and the start of multiplayer. Every world comes from a seed, so the forests, savannas and caves are different each time.",
  },
  {
    slug: "snaibo", gallery: [{ src: "/projects/snaibo-2.jpg", alt: "A script running, with its output repeated in the output log" }, { src: "/projects/snaibo-3.jpg", alt: "Creating a new .snaibo script file" }],
    title: "Snaibo", category: "Scripting language", status: "experiment", listing: "small", period: "2025",
    summary: "A small scripting language with statements I made up. A parser written in C++ runs the .snaibo files.",
    thumbnail_url: "/projects/snaibo.jpg", thumbnail_alt: "The Snaibo code editor with a short script that repeats a hello world",
    stack: ["C++"],
    body: "I wrote a text parser in C++ that reads .snaibo files and runs them. I can add my own statements with different parameters, and there's a small code editor for writing and running scripts. It's unfinished, but it taught me how a language gets read and run.",
  },
  {
    slug: "flappy-vhs", gallery: [{ src: "/projects/flappy-vhs-2.jpg", alt: "The start menu with three difficulty levels" }, { src: "/projects/flappy-vhs-3.jpg", alt: "The game over screen with the score and high score" }],
    title: "Flappy VHS", category: "Arcade game", status: "archived", listing: "small", period: "2025",
    summary: "Flappy Bird with a VHS look, made in one day.",
    thumbnail_url: "/projects/flappy-vhs.jpg", thumbnail_alt: "A small bird flying between green pipes with a VHS filter over everything",
    website_url: "https://www.youtube.com/watch?v=xMnPQxotlio", stack: ["Unreal Engine 5"],
    body: "I made this alone in one day, to see how much I could finish. It has difficulty levels, a high score and a VHS filter over everything. A few textures and assets are from Sketchfab. I don't plan to continue it.",
  },
  {
    slug: "invert-nest", gallery: [{ src: "/projects/invert-nest-2.jpg", alt: "A product page for an aquarium, with an order form" }, { src: "/projects/invert-nest-3.jpg", alt: "A category page for amphibian enclosures" }],
    title: "Invert Nest", category: "Webshop", status: "archived", listing: "small", period: "2025",
    summary: "A local webshop for pet supplies, mostly for invertebrates. It didn't catch on, and it's offline now.",
    thumbnail_url: "/projects/invert-nest.jpg", thumbnail_alt: "The Invert Nest homepage with featured pet products",
    stack: ["HTML", "CSS", "JavaScript"],
    body: "Invert Nest sold animal supplies in my area, mostly for pet invertebrates. I could add products myself, and people could order them on the site. It was plain HTML, CSS and JavaScript. It didn't catch on the way I'd hoped, so it's no longer running.",
  },
  {
    slug: "jeopardy", gallery: [{ src: "/projects/jeopardy-2.jpg", alt: "The start screen, where you pick the number of teams" }, { src: "/projects/jeopardy-3.jpg", alt: "A question opened from the board" }],
    title: "Jeopardy", category: "Party game", status: "archived", listing: "small", period: "2025",
    summary: "Jeopardy with its own board editor. Write your own questions and play them in teams.",
    thumbnail_url: "/projects/jeopardy.jpg", thumbnail_alt: "A Jeopardy board with four themes and point values from 100 to 500",
    stack: ["Unreal Engine 5", "C++"],
    body: "You make a board in the built-in editor and then play it in teams. I built all of it in one day. It can't save boards to a file yet, so that's what I'd add next.",
  },
  {
    slug: "plus-one-speed-per-second", gallery: [{ src: "/projects/plus-one-speed-2.jpg", alt: "The start screen" }, { src: "/projects/plus-one-speed-3.jpg", alt: "Running across the map past a 400 meter dash minigame" }],
    title: "+1 Speed Per Second", category: "Game prototype", status: "experiment", listing: "small", period: "2025",
    summary: "You get a bit faster every second. Based on a Roblox game, and made to try out different mechanics.",
    thumbnail_url: "/projects/plus-one-speed.jpg", thumbnail_alt: "A character standing in front of colourful doors in a Door of Fortune minigame",
    stack: ["Unreal Engine 5"],
    body: "Every second you get +1 speed. You can play minigames to win trophies, and those give you even more speed per second. It's based on a Roblox game that works in a similar way. I made it to try building different mechanics.",
  },
  {
    slug: "crops-vs-creeps", gallery: [{ src: "/projects/crops-vs-creeps-2.jpg", alt: "Choosing a difficulty, with a walnut and a creep in the background" }],
    title: "Crops vs Creeps", category: "Tower defence", status: "archived", listing: "small", period: "",
    summary: "A Plants vs Zombies clone I made from scratch for fun.",
    thumbnail_url: "/projects/crops-vs-creeps.jpg", thumbnail_alt: "A checkered green lawn with plants defending against creeps",
    stack: ["Game dev"],
    body: "You defend a lawn with plants while creeps come at you, like in Plants vs Zombies. I built it from scratch for fun, with free assets I found online.",
  },
  {
    // Added after the others, so their ids stay the same. sort_order 0 lists it right after Casfyre.
    slug: "hi-stranger", sort_order: 0, lessons: "A new version can't cut people off. Each deploy used to drop everyone in the middle of a chat. Now chats survive a lost connection, and people who are talking stay connected.\nLet a person decide on reports. At first, reports acted on their own. Now they wait for a moderator on a small dashboard.\nCheck the live site after every deploy. A script does it, because something that works on my computer can still fail with 200 people online.",
    gallery: [{ src: "/projects/hi-stranger-2.jpg", alt: "A Last minute chat with someone from Saudi Arabia, with 23 seconds left to decide whether to keep talking" }, { src: "/projects/hi-stranger-3.jpg", alt: "A sample chat with someone from Japan about Osaka and takoyaki" }, { src: "/projects/hi-stranger-4.jpg", alt: "The map, with 12 of 195 countries talked to" }],
    title: "hi-stranger", category: "Anonymous chat", status: "active", listing: "selected", period: "2026 – now",
    summary: "Text one random person somewhere in the world. There's no account, no ads and no trackers. The most people online at once so far is 217.",
    thumbnail_url: "/projects/hi-stranger.jpg", thumbnail_alt: "The hi-stranger home page, with a big \"Hi, stranger*\" and a coloured band for each way to chat",
    website_url: "https://hi-stranger.app/", stack: ["Next.js", "Cloudflare", "Supabase"],
    body: "## What it is\n\nhi-stranger pairs you with one random person for a text chat. You see which country they're from, and that's it. There's no account, no ads and no trackers. You have to be 18 or older.\n\n## Ways to chat\n\n- **Last minute:** 90 seconds on a timer. Near the end you each choose in secret whether to keep talking.\n- **New countries:** someone from a country you haven't talked to yet. Every country you talk to goes on your map.\n- **The weekly mode:** a different one each week, like Would you rather, Two truths and a lie or Draw and guess. Everyone votes for the next one.\n- **Private room:** you and someone you invite, in any mode.\n\nIf you both tap Stay, you can write to each other any time and play games like chess.\n\n## Making it\n\nThe first version took a few days. Since then I've added message translation, chats that survive a page reload, a dashboard for moderators and 42 languages.",
  },
  {
    // sort_order 0 as well, and the last id, so it comes right after hi-stranger.
    slug: "birthday-funland", sort_order: 0, lessons: "Hiding has to feel fair. The clown used to find me under a table, even when I got there before it came into the room. Now it only finds you if it's in the same room and sees you hide.\nAn easy way out makes for a short game. At first you could escape in one night. Now each rescue is its own small puzzle, and the items you need aren't always in the same place.\nLet other people play it early. We had 8 playtesters, and one of them got pushed into a gap by a locker door and couldn't get out.",
    gallery: [{ src: "/projects/birthday-funland-2.jpg", alt: "The arcade, with a row of machines and claw machines along the wall" }, { src: "/projects/birthday-funland-3.jpg", alt: "The birthday table, right when Dad asks if the music just stopped" }, { src: "/projects/birthday-funland-4.jpg", alt: "One of the small games you can play on the arcade machines" }],
    title: "Birthday Funland", category: "Horror game", status: "archived", listing: "selected", period: "2026",
    summary: "A first-person horror game with a PS1 look, made in 30 days. It's your 7th birthday, and there's a clown in the ball pit.",
    thumbnail_url: "/projects/birthday-funland.jpg", thumbnail_alt: "The entrance of Birthday Funland at night, with the clown standing in the doorway",
    website_url: "https://bigbeardedstudios.itch.io/birthday-funland", stack: ["Unity", "C#"],
    body: "## The game\n\nYou play as Timothy, who just turned 7. Your family takes you to Funland to eat cake and play in the arcade. Then the doors lock and a clown climbs out of the ball pit.\n\nYou can't fight it, so you have to hide, keep quiet and throw things to make it look somewhere else. If it catches you, it takes someone from your family instead. There are 5 ways out and 8 endings. It's free on itch.io.\n\n## Making it\n\nThis was a 30 day project, made with Big Bearded Studios. Rag runs the studio and built the game with me, Dawn wrote the story and Devan did the web design.\n\nRag and I shared the gameplay, levels and puzzles. I also made the menus and the interface, the 14 small games on the arcade machines, the cutscenes, the endings and the trailer.",
  },
];
export const demoProjects: Project[] = projectInputs.map((project, index) => ({
  ...timestamps, id: `10000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
  thumbnail_url: null, thumbnail_alt: "", website_url: null, source_url: null, featured: false, gallery: [], lessons: "",
  ...project, translations: projectTranslations[project.slug] ?? {}, published: true, sort_order: project.sort_order ?? index,
})).sort((a, b) => a.sort_order - b.sort_order || a.id.localeCompare(b.id)); // Same order as the database.
// Sample writing is shown only in demo mode. The database seed leaves it unpublished.
export const demoPosts: Post[] = ([
  { ...timestamps, id: "20000000-0000-4000-8000-000000000001", slug: "a-place-for-project-notes", title: "A place for project notes", excerpt: "What I'm making, what I decided and what I learned.", body: "This is a sample entry, here so you can try the writing section before connecting a database. Replace it with your own words in the editor.\n\n## A few things this space can hold\n\n- Progress on an ongoing project\n- An interesting problem and how you solved it\n- Something you tried that didn’t work\n\nYou can use **Markdown**, add links, write code, and include images.\n\n```ts\nconst smallThings = [\"build\", \"notice\", \"improve\"];\n```\n\nA post can stay as a draft until you’re ready to publish it.", cover_url: null, cover_alt: "", tags: ["Sample entry"], published: true, published_at: "2026-09-26T12:00:00Z" },
  { ...timestamps, id: "20000000-0000-4000-8000-000000000002", slug: "notes-from-the-workbench", title: "Notes from the workbench", excerpt: "A second sample entry, for shorter updates.", body: "This is another sample entry. It shows how a short note looks next to a longer article.\n\n> Replace these sample posts with your own writing, then publish them when they're ready.", cover_url: null, cover_alt: "", tags: ["Sample entry"], published: true, published_at: "2026-09-20T12:00:00Z" },
] satisfies Omit<Post, "translations">[]).map((post) => ({ ...post, translations: postTranslations[post.slug] ?? {} }));
export const demoGroups: ToolGroup[] = [
  ["Building for the web", "What most of my websites and apps are made with."],
  ["Data and accounts", "Databases, storage and sign-in."],
  ["Shipping it", "Hosting, payments, emails and Android."],
  ["Keeping it working", "Tests and checks that run before a release."],
  ["Making games", "What I've made my games with."],
  ["Where I write code", "My editor, and the AI tools I use with it."],
  ["Every day", "Open most days."],
].map(([label, description], index) => ({ ...timestamps, id: `30000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`, label, description, translations: groupTranslations[label] ?? {}, sort_order: index, published: true }));
const toolInputs = [
  [0, "Next.js", "https://nextjs.org/", "nextdotjs", "Casfyre, hi-stranger, Vaikusruum and this site"],
  [0, "React", "https://react.dev/", "react", "Every interface I build"],
  [0, "TypeScript", "https://www.typescriptlang.org/", "typescript", "Every web project"],
  [0, "Astro", "https://astro.build/", "astro", "Kanto's server-rendered pages"],
  [0, "Tailwind CSS", "https://tailwindcss.com/", "tailwindcss", "Styling in Casfyre and Kanto"],
  [0, "Zod", "https://zod.dev/", "zod", "Checking every form and API input"],
  [1, "Supabase", "https://supabase.com/", "supabase", "Database, sign-in and storage for most of my projects"],
  [1, "PostgreSQL", "https://www.postgresql.org/", "postgresql", "The database behind most of my projects, with row-level security"],
  [1, "Drizzle", "https://orm.drizzle.team/", "drizzle", "Kanto's schema and migrations"],
  [1, "Better Auth", "https://www.better-auth.com/", "betterauth", "Kanto's accounts and sessions"],
  [2, "Cloudflare Workers", "https://workers.cloudflare.com/", "cloudflareworkers", "Runs Casfyre, hi-stranger and this site"],
  [2, "Vercel", "https://vercel.com/", "vercel", "Kanto and Vaikusruum"],
  [2, "Stripe", "https://stripe.com/", "stripe", "Casfyre's payments and seller payouts"],
  [2, "Resend", "https://resend.com/", "resend", "Emails from Casfyre, Kanto and Vaikusruum"],
  [2, "Capacitor", "https://capacitorjs.com/", "capacitor", "Wrapping Kanto as an Android app"],
  [3, "Playwright", "https://playwright.dev/", null, "End-to-end tests for Casfyre and Vaikusruum"],
  [3, "Vitest", "https://vitest.dev/", "vitest", "Unit tests in Vaikusruum"],
  [3, "Oxlint", "https://oxc.rs/", "oxc", "Fast linting in Casfyre"],
  [3, "GitHub Actions", "https://github.com/features/actions", "githubactions", "Checks on every push"],
  [4, "Unreal Engine", "https://www.unrealengine.com/", "unrealengine", "The Last Customer and most of my older games"],
  [4, "C++", "https://isocpp.org/", "cplusplus", "Gameplay code, and Snaibo"],
  [4, "Godot", "https://godotengine.org/", "godotengine", "Casmine, on a custom build with Voxel Tools"],
  [4, "Rider", "https://www.jetbrains.com/rider/", "rider", "For C++ and Unreal"],
  [5, "Zed", "https://zed.dev/", "zedindustries", "My code editor"],
  [5, "Claude Code", "https://claude.com/claude-code", "claudecode", "Pair programming, and reviews before a release"],
  [5, "Codex", "https://openai.com/codex/", null, "A second opinion on bigger changes"],
  [5, "Git", "https://git-scm.com/", "git", "Version control"],
  [5, "GitHub", "https://github.com/", "github", "Repositories"],
  [6, "macOS", "https://www.apple.com/macos/", "macos", "On a MacBook Air"],
  [6, "ChatGPT", "https://chatgpt.com/", null, "Second opinions"],
] as const;
export const demoTools: Tool[] = toolInputs.map(([group, name, url, icon_slug, notes], index) => ({
  ...timestamps, id: `40000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
  group_id: demoGroups[group].id, name, url, icon_slug, notes, icon_url: null, translations: toolTranslations[name] ?? {}, sort_order: index, published: true,
}));
