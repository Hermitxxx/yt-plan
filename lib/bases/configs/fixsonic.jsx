// FixSonic base: gaming on PS5, Portal, Switch, Meta Quest, mobile and PC.
const config = {
  slug: "fixsonic",
  name: "FixSonic",
  logo: "FS",
  subtitle: "Pick a console, then a folder, then a problem area or game",
  deviceLabel: "Console",
  searchPlaceholder: "Find a game or problem area",
  storageKey: "fixsonic-base",
  // Purple instead of the default green
  theme: {
    "--bar": "light-dark(#2b2370,#211b57)",
    "--acc": "light-dark(#4b3fd1,#8f86ff)",
    "--hl": "light-dark(#eeedfc,#211f3d)",
  },
  folderItemsLabel: "accounts and apps",
  // Trending topics show in a Trending list inside their folder (lib/bases/trends.js); none stay a channel tab.
  trendTabs: [],
  // Which console a trend card goes to. Cards not listed go by trendMatch on their device text.
  // An object splits a card's topics by title.
  trendPlaces: {
    "Christmas: new console setup": { Switch: /switch/i, Quest: /quest/i, PS5: "*" },
    "Roblox connection errors": { Mobile: /iphone|android/i, "PC games": "*" },
  },
  // Which folder each trending topic goes to: its "Trending" list sits at the top of that folder.
  // [title RegExp, folder]; first match wins, then the card's name is tried, then "*".
  trendFolders: {
    PS5: [
      [/dualsense|controller|pair/i, "Controllers and accessories"],
      [/ea fc|gta|roblox/i, "Games"],
      ["*", "PS5 system"],
    ],
    Switch: [
      [/switch 2/i, "Switch 2 system"],
      ["*", "Switch and OLED system"],
    ],
    Quest: [
      [/controller/i, "Quest controllers"],
      [/\bgames?\b/i, "Quest games"],
      ["*", "Quest headset"],
    ],
    Mobile: [
      [/android/i, "Android games"],
      ["*", "iPhone games"],
    ],
    "PC games": [
      [/steam|launcher|epic/i, "Launchers"],
      ["*", "PC games"],
    ],
  },
  trendMatch: [
    [/portal/i, "Portal"],
    [/ps5|playstation/i, "PS5"],
    [/switch/i, "Switch"],
    [/quest/i, "Quest"],
    [/xbox/i, "Xbox"],
    [/iphone|android|mobile/i, "Mobile"],
    [/\bpc\b|steam/i, "PC games"],
  ],
  autoFirstApp: true,
  emptyListText: "No topics yet. This list is waiting for research.",
  appsHeading: (folder, item) => `Problem areas in ${item.n}. Tap one to see its problem list`,
  selfChip: (item) => (item.p ? `${item.n} itself` : null),
  sourceText: (deviceName, x) =>
    deviceName === "Trending"
      ? "Trend found in this week's news, patch notes and support forums. Only game and console problems are listed; login, PSN and payments go to Tech Analytics 360."
      : x.p
        ? `Real problems players hit on ${deviceName}, plus what they search. Topics with a video already on FixSonic show under Done. Tags show search signals where we have them.`
        : "Not researched yet. Gets its own list when we reach it.",
  note: "Counts are FixSonic videos for that platform, matched by name in the 2,160 uploaded titles, so they are approximate. Status changes stay in this browser only.",
  icons: {
    power: (
      <>
        <path d="M12 3v8" />
        <path d="M6.3 7.3a8 8 0 1 0 11.4 0" />
      </>
    ),
    tv: (
      <>
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
    sound: (
      <>
        <path d="M4 10v4h4l5 4V6L8 10z" />
        <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
      </>
    ),
    wifi: (
      <>
        <path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19" r=".8" />
      </>
    ),
    disk: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M7 14h.01M11 14h6" />
      </>
    ),
    update: (
      <>
        <path d="M20 11a8 8 0 1 0-2.3 5.7" />
        <path d="M20 4v7h-7" />
      </>
    ),
    heat: (
      <>
        <path d="M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-5 0 2 1 3 2 3 0-3 0-5 1-8z" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </>
    ),
    alert: (
      <>
        <path d="M12 3l10 18H2z" />
        <path d="M12 10v5M12 18h.01" />
      </>
    ),
    pad: (
      <>
        <path d="M7 8h10a5 5 0 0 1 4.6 7l-.6 1.4A2.5 2.5 0 0 1 16.6 17L15 15H9l-1.6 2a2.5 2.5 0 0 1-4.4-.6L2.4 15A5 5 0 0 1 7 8z" />
        <path d="M7 11v3M5.5 12.5h3M15.5 12h.01M17.5 13.5h.01" />
      </>
    ),
    vr: (
      <>
        <rect x="2" y="7" width="20" height="10" rx="3" />
        <circle cx="8" cy="12" r="2" />
        <circle cx="16" cy="12" r="2" />
        <path d="M10.5 15.5l1.5-1.5 1.5 1.5" />
      </>
    ),
    ball: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7l4 3-1.5 4.5h-5L8 10z" />
        <path d="M12 3v4M21 10l-5 0M3 10h5M7 20l2-5.5M17 20l-2-5.5" />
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
