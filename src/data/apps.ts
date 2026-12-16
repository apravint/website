export type AppGroup = "Tamil reading & devotion" | "Desk Clock" | "Tools" | "Travel guides";

export interface PlayApp {
  /** Google Play package name. */
  id: string;
  name: string;
  group: AppGroup;
  summary: string;
  /** Path under public/. */
  icon: string;
  /** The app's own privacy policy, for groups without a shared one. */
  privacy?: string;
  /** The web version on this site, under /play/. */
  web?: string;
}

export const playUrl = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const APP_GROUPS: { id: AppGroup; intro: string; privacy?: string }[] = [
  {
    id: "Tamil reading & devotion",
    intro: "Thirteen apps from one Flutter codebase: Tamil literature, scripture and daily tools, mostly offline.",
    privacy: "/legal/?tab=privacy",
  },
  {
    id: "Desk Clock",
    intro: "Big, full-screen timers for a phone on a stand, with OLED black and burn-in protection.",
    privacy: "/desk-clock/privacy/",
  },
  {
    id: "Tools",
    intro: "Everyday tools that work offline and keep what you scan on your phone, plus a home-screen launcher.",
  },
  {
    id: "Travel guides",
    intro: "Offline city guides with a map, transport, weather and emergency help, in your language.",
    privacy: "/city-guides/privacy/",
  },
];

export const APPS: PlayApp[] = [
  {
    id: "io.ionic.starter.pravintest1",
    name: "Tamil Kavithai: Kural & Poems",
    group: "Tamil reading & devotion",
    summary: "Sangam, Bhakti and modern Tamil poems with Thirukkural, quote cards and videos.",
    icon: "/apps/tamil-kavithai.png",
    web: "/play/tamil/?app=full",
  },
  {
    id: "io.tamilkavithai.thirukkural",
    name: "Thirukkural Daily",
    group: "Tamil reading & devotion",
    summary: "All 1,330 kurals with meanings, a kural a day, quizzes and a home-screen widget.",
    icon: "/apps/thirukkural.png",
    web: "/play/tamil/?app=kural",
  },
  {
    id: "io.tamilkavithai.statusmaker",
    name: "Status Maker: Quote & Video",
    group: "Tamil reading & devotion",
    summary: "Write a status and get a quote image or a voice video, in any language.",
    icon: "/apps/status-maker.png",
  },
  {
    id: "io.tamilkavithai.bhakti",
    name: "Bhakti Daily: Thevaram Prayers",
    group: "Tamil reading & devotion",
    summary: "A Tamil prayer every day: Thevaram, Thiruvasagam, Thiruppavai and festivals.",
    icon: "/apps/bhakti.png",
    web: "/play/tamil/?app=bhakti",
  },
  {
    id: "io.tamilkavithai.bharathi",
    name: "Bharathiyar Kavithaigal Tamil",
    group: "Tamil reading & devotion",
    summary: "Mahakavi Bharathi's poems with meanings in Tamil and English, a poem every day.",
    icon: "/apps/bharathiyar.png",
    web: "/play/tamil/?app=bharathi",
  },
  {
    id: "io.tamilkavithai.health",
    name: "Health A–Z: Diseases Guide",
    group: "Tamil reading & devotion",
    summary: "A plain-language guide to 1,000 diseases and conditions, in your language.",
    icon: "/apps/health.png",
    web: "/play/tamil/?app=health",
  },
  {
    id: "io.tamilkavithai.panchangam",
    name: "Tamil Panchangam: Nalla Neram",
    group: "Tamil reading & devotion",
    summary: "Rahu kalam, nalla neram and the daily Tamil panchangam for your city.",
    icon: "/apps/panchangam.png",
    web: "/play/tamil/?app=panchangam",
  },
  {
    id: "io.tamilkavithai.gita",
    name: "Bhagavad Gita Tamil: Bharathi",
    group: "Tamil reading & devotion",
    summary: "All 701 verses of the Gita with Mahakavi Bharathiyar's Tamil translation.",
    icon: "/apps/gita.png",
    web: "/play/tamil/?app=gita",
  },
  {
    id: "io.tamilkavithai.bible",
    name: "Tamil Bible: IRV Tamil + KJV",
    group: "Tamil reading & devotion",
    summary: "The whole Bible in Tamil (IRV) with the King James English, and a verse every day.",
    icon: "/apps/bible.png",
    web: "/play/tamil/?app=bible",
  },
  {
    id: "io.tamilkavithai.quran",
    name: "Quran in Tamil: Arabic & Tamil",
    group: "Tamil reading & devotion",
    summary: "All 6,236 ayat in the original Arabic with a Tamil translation, offline.",
    icon: "/apps/quran.png",
    web: "/play/tamil/?app=quran",
  },
  {
    id: "io.tamilkavithai.proverbs",
    name: "Tamil Proverbs: Pazhamozhi",
    group: "Tamil reading & devotion",
    summary: "6,900 Tamil proverbs with meanings, and a proverb a day as a card or a video.",
    icon: "/apps/proverbs.png",
  },
  {
    id: "io.tamilkavithai.babynames",
    name: "Tamil Baby Names with Meaning",
    group: "Tamil reading & devotion",
    summary: "Pure Tamil and popular baby names for boys and girls, each with its meaning.",
    icon: "/apps/baby-names.png",
  },
  {
    id: "io.tamilkavithai.kambaramayanam",
    name: "Kamba Ramayanam: Tamil Epic",
    group: "Tamil reading & devotion",
    summary: "Kambar's Tamil Ramayanam: over 10,000 verses by kandam and padalam, and a verse a day.",
    icon: "/apps/kamba-ramayanam.png",
  },
  {
    id: "com.apravint.deskclock.clock",
    name: "Desk Clock: Nightstand & Night",
    group: "Desk Clock",
    summary: "A big full-screen desk and bedside clock with OLED black and a night dimmer.",
    icon: "/apps/desk-clock.png",
    web: "/play/desk-clock/",
  },
  {
    id: "com.apravint.deskclock.focus",
    name: "Desk Focus: Pomodoro Timer",
    group: "Desk Clock",
    summary: "A full-screen Pomodoro focus timer for study and work, with big numbers.",
    icon: "/apps/desk-focus.png",
  },
  {
    id: "com.apravint.deskclock.timer",
    name: "Desk Intervals: HIIT Timer",
    group: "Desk Clock",
    summary: "A big interval timer and stopwatch for HIIT, Tabata and EMOM workouts.",
    icon: "/apps/desk-timer.png",
  },
  {
    id: "com.apravint.tools.qr",
    name: "QR Scanner & Maker: Offline",
    group: "Tools",
    summary: "Scan and make QR codes, even offline. Nothing you scan leaves your phone.",
    icon: "/apps/qr.png",
    privacy: "/tools/qr/privacy/",
    web: "/play/qr/",
  },
  {
    id: "com.apravint.tools.scanner",
    name: "Document Scanner to PDF",
    group: "Tools",
    summary: "Turn paper into a clean PDF, then name, share and save it. Scans stay on your phone.",
    icon: "/apps/doc-scanner.png",
    privacy: "/tools/scanner/privacy/",
  },
  {
    id: "com.apravint.tools.passport",
    name: "Passport Photo Maker",
    group: "Tools",
    summary: "Passport and visa photos at home: right size, plain background, print or upload.",
    icon: "/apps/passport-photo.png",
    privacy: "/tools/passport/privacy/",
  },
  {
    id: "com.apravint.tools.age",
    name: "Age Calculator & Birthday",
    group: "Tools",
    summary: "Your exact age in years, months and days, and a countdown to your next birthday.",
    icon: "/apps/age-calculator.png",
    privacy: "/tools/age/privacy/",
  },
  {
    id: "com.apravint.iramlauncher",
    name: "IRAM Launcher: Tiling & Dock",
    group: "Tools",
    summary: "A home screen with Tiling, Dock and Taskbar styles and 43 colour themes.",
    icon: "/apps/iram-launcher.png",
    privacy: "/launcher/privacy/",
  },
  {
    id: "com.apravint.puthagam",
    name: "Puthagam: AI Gift Book Writer",
    group: "Tools",
    summary: "Write a gift story or poems in Tamil or English with AI, then share it as a PDF.",
    icon: "/apps/puthagam.png",
    privacy: "/tools/puthagam/privacy/",
  },
  {
    id: "com.apravint.tamilwidgets",
    name: "Tamil Widgets: Calendar, Clock",
    group: "Tools",
    summary: "Home-screen widgets: Tamil date, panchangam, Rahu kalam, Kural and clocks. Paid.",
    icon: "/apps/tamil-widgets.png",
    privacy: "/tamilwidgets/privacy/",
  },
  {
    id: "com.apravint.sitereport",
    name: "Site Report: Snag & Inspection",
    group: "Tools",
    summary: "Record site issues with photos, then send a PDF report with your logo. Paid.",
    icon: "/apps/site-report.png",
    privacy: "/sitereport/privacy/",
  },
  {
    id: "com.apravint.rentbook",
    name: "Rent Book: Rent Receipt Maker",
    group: "Tools",
    summary: "Track who has paid rent and share PDF rent receipts on WhatsApp. Paid.",
    icon: "/apps/rent-book.png",
    privacy: "/rentbook/privacy/",
  },
  {
    id: "com.apravint.cityguide.dubai",
    name: "Dubai Travel Guide: Offline",
    group: "Travel guides",
    summary: "A Dubai guide in your language: offline map, metro, weather and emergency help.",
    icon: "/apps/dubai-guide.png",
  },
  {
    id: "com.apravint.cityguide.singapore",
    name: "Singapore Guide: Offline Map",
    group: "Travel guides",
    summary: "A Singapore guide in your language: offline map, MRT, weather and emergency help.",
    icon: "/apps/singapore-guide.png",
  },
];
