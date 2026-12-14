// Social Analytic 360 base: Windows PC, laptops, TV, routers, printers and smart home.
const config = {
  slug: "social-analytic-360",
  name: "Social Analytic 360",
  logo: "SA",
  subtitle: "Computer & home: pick a tab, then a folder, then a list",
  deviceLabel: "Tab",
  searchPlaceholder: "Find a folder or list",
  storageKey: "sa360-base",
  folderItemsLabel: "lists",
  // Trending topics show in a Trending list inside their folder (lib/bases/trends.js); none stay a channel tab.
  trendTabs: [],
  // Which tab a trend card goes to, by its device text (Windows PC when nothing matches).
  // Which folder each trending topic goes to: its "Trending" list sits at the top of that folder.
  // [title RegExp, folder]; first match wins, then the card's name is tried, then "*".
  trendFolders: {
    "Windows PC": [
      [/won'?t boot|crash(es)? at boot|black screen/i, "Won't boot / black screen"],
      [/memory integrity|core isolation|secure boot|defender|bitlocker/i, "Security (Defender, BitLocker)"],
      [/driver/i, "Drivers"],
      [/\busb\b|\bdac\b|headset|sound|audio/i, "Sound"],
      [/\bkb\d|update|2\dh2/i, "Windows Update"],
      ["*", "Settings and hidden features"],
    ],
  },
  trendMatch: [
    [/laptop/i, "Windows laptops"],
    [/\bgpu\b|\bram\b|\bssd\b|motherboard/i, "PC parts"],
    [/monitor/i, "Monitors"],
    [/\btv\b/i, "Smart TV"],
    [/router|wi-?fi/i, "Routers & internet"],
    [/printer/i, "Printers"],
    [/alexa|google home|smart home|cctv/i, "Smart home"],
    [/keyboard|mouse|webcam/i, "Keyboard / mouse / webcam"],
    [/windows|\bpc\b/i, "Windows PC"],
  ],
  noListText: "Not researched yet. Type \"next\" to Claude when it's this list's turn.",
  appsHeading: (folder, item) => `Versions inside ${item.n}. Tap one to see its topic list`,
  selfChip: (item) => `${item.n} itself`,
  sourceText: (deviceName, x) =>
    deviceName === "Trending"
      ? "Trend found in Microsoft release health and this week's tech news. Only the PC and home device side is listed; app and account parts go to Tech Analytics 360, game crashes to FixSonic."
      : x.p
        ? `Real problems people hit on ${deviceName} (Microsoft release health, Q&A, Reddit, news), plus what they search. Done marks come from the uploaded-video list once it's added.`
        : "Not researched yet. Gets its own deep list when we reach it.",
  note: "Base for Social Analytic 360 (Windows, PC parts, monitors, TV, routers, printers, smart home). Researched so far: Windows PC. Uploaded-video check waits for the channel's uploaded list. Status changes stay in this browser only.",
  icons: {
    pc: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    monitor: (
      <>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M9 21h6M12 17v4" />
      </>
    ),
    update: (
      <>
        <path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4" />
      </>
    ),
    chip: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="1" />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
      </>
    ),
    sound: (
      <>
        <path d="M4 9v6h4l5 4V5L8 9H4z" />
        <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11" />
      </>
    ),
    usb: (
      <>
        <path d="M12 3v14M9 6l3-3 3 3M7 11v2l5 3M17 9v3l-5 3" />
        <circle cx="12" cy="19" r="2" />
      </>
    ),
    wifi: (
      <>
        <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19.5" r=".8" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    laptop: (
      <>
        <rect x="5" y="5" width="14" height="10" rx="1" />
        <path d="M2 19h20l-2-4H4z" />
      </>
    ),
    tv: (
      <>
        <rect x="2" y="5" width="20" height="13" rx="2" />
        <path d="M8 21h8M9 2l3 3 3-3" />
      </>
    ),
    printer: (
      <>
        <path d="M6 9V3h12v6" />
        <rect x="3" y="9" width="18" height="8" rx="2" />
        <path d="M7 14h10v7H7z" />
      </>
    ),
    home: (
      <>
        <path d="M3 11l9-7 9 7M5 10v10h14V10" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
    keyboard: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
      </>
    ),
    cam: (
      <>
        <circle cx="12" cy="10" r="6" />
        <circle cx="12" cy="10" r="2" />
        <path d="M8 21h8M12 16v5" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    ),
    face: (
      <>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <circle cx="9.5" cy="10" r=".6" />
        <circle cx="14.5" cy="10" r=".6" />
        <path d="M9 15c1.5 1.2 4.5 1.2 6 0" />
      </>
    ),
    music: (
      <>
        <rect x="4" y="8" width="3" height="12" rx="1" />
        <rect x="9" y="4" width="3" height="16" rx="1" />
        <rect x="14" y="10" width="3" height="10" rx="1" />
        <rect x="19" y="6" width="3" height="14" rx="1" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="9" width="18" height="12" rx="2" />
        <path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s4 1 6 1zm0 0c2-4 6-4 6-1s-4 1-6 1z" />
      </>
    ),
    card: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
    game: (
      <>
        <path d="M6 9h4M8 7v4M15 10h.01M18 8h.01" />
        <rect x="2" y="5" width="20" height="10" rx="5" />
      </>
    ),
    phone: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    cloud: (
      <>
        <path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z" />
      </>
    ),
    bank: (
      <>
        <path d="M3 10l9-5 9 5M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />
      </>
    ),
  },
};

export default config;
