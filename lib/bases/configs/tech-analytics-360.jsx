// Tech Analytics 360 base: apps and accounts on every device.
const config = {
  slug: "tech-analytics-360",
  name: "Tech Analytics 360",
  logo: "TA",
  subtitle: "Pick a device, then a folder, then an app",
  deviceLabel: "Device",
  searchPlaceholder: "Find an account or app",
  storageKey: "ta360-base",
  folderItemsLabel: "accounts and apps",
  // Trending topics show in a Trending list inside their folder (lib/bases/trends.js); none stay a channel tab.
  // A card for "iPhone and Android" shows on both, sharing one status per topic.
  trendTabs: [],
  // Cards not listed go by trendMatch on their device text. An object splits a card's topics by title.
  trendPlaces: {
    "GTA 6 on PS5 and Xbox": ["Consoles"],
    // iPhone-only steps stay off Android
    "New phone for the holidays": ["iPhone", ["Android", /^(?!.*(iphone|apple)).*$/i]],
    "Gift card season": { Consoles: /playstation|steam|xbox|nintendo/i, iPhone: "*" },
  },
  // Which folder each trending topic goes to: its "Trending" list sits at the top of that folder.
  // [title RegExp, folder]; first match wins, then the card's name is tried, then "*".
  trendFolders: {
    "*": [
      [/spotify|youtube recap|apple music|replay|netflix|wrapped/i, "Streaming"],
      [/whatsapp|imessage|facetime|messenger|telegram/i, "Messaging"],
      [/facebook|instagram|meta verified|tiktok/i, "Social Media"],
      [/roblox|playstation|psn|steam|gta|xbox|epic games/i, "Gaming Accounts"],
      [/bank|chase|zelle|apple pay|paypal|gift card/i, "Money & Payments"],
      [/authenticator|passkey|password/i, "Security & Passwords"],
      [/icloud|google drive|dropbox|onedrive/i, "Cloud Storage"],
      [/gmail|outlook|\bmail\b/i, "Email"],
      ["*", "Main Accounts"],
    ],
    Consoles: [["*", "Console Accounts"]],
  },
  trendMatch: [
    [/iphone|\bios\b|apple/i, "iPhone"],
    [/android/i, "Android"],
    [/\bpc\b|windows|mac|computer/i, "Computer"],
    [/\btv\b/i, "TV"],
    [/console|ps5|xbox|switch/i, "Consoles"],
  ],
  rankedSearch: true,
  // Used for an account or app that has no researched list yet ({n} = its name)
  genericProblems: [
    "Can't log in to {n} or forgot the password",
    "{n} verification code not coming",
    "{n} two-step, authenticator or passkey problems",
    "{n} account hacked, how to get it back",
    "{n} account banned, disabled or suspended",
    "Delete or deactivate your {n} account",
    "Change the email or phone on your {n} account",
    "Cancel a {n} subscription and get a refund",
    "{n} payment failed or card declined",
    "Link or unlink your {n} account",
    "{n} privacy settings",
    "Download your {n} data",
    "{n} not working or crashing",
    "{n} notifications not working",
    "{n} storage full",
  ],
  appsHeading: (folder, item) =>
    `${folder.f === "Console Accounts" ? "Accounts on " : "Apps inside "}${item.n}. Tap one to see its problem list`,
  selfChip: (item) => `${item.n} itself`,
  sourceText: (deviceName, x) =>
    deviceName === "Trending"
      ? "Trend found in this week's news and support pages. Only the account and app side is listed; crashes go to FixSonic."
      : x.p
        ? `Real problems people hit on ${deviceName}, plus what they search. Topics with a video already on the channel show under Done. Tags come from real YouTube searches, High search first and Low search last.`
        : "General problem list for now. Gets its own researched list when we reach it.",
  note: "Demo. Counts are videos for the chosen device only, matched by name in the 5,256 Tech Analytics 360 titles, so they are approximate. Status changes stay in this browser only.",
  icons: {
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
