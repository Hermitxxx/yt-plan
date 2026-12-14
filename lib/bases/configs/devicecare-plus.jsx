// DeviceCare+ base: Android phones, watches and earbuds.
const config = {
  slug: "devicecare-plus",
  name: "DeviceCare+",
  logo: "DC+",
  subtitle: "Android phones, watches and buds. Pick a brand, then a folder, then a model",
  deviceLabel: "Brand",
  searchPlaceholder: "Find a brand or model",
  storageKey: "dcplus-base",
  folderItemsLabel: "brand and model lists",
  // Trending topics show in a Trending list inside their folder (lib/bases/trends.js); none stay a channel tab.
  trendTabs: [],
  // Which brand a trend card goes to, by its device text.
  // Which folder each trending topic goes to: its "Trending" list sits at the top of that folder.
  // [title RegExp, folder]; first match wins, then the card's name is tried, then "*".
  trendFolders: {
    "*": [
      [/\bsim\b|mobile data|\b5g\b|\blte\b|wi-?fi calling|\bcalls?\b|esim/i, "SIM / Mobile data / eSIM / Calls"],
      [/wi-?fi|internet/i, "Wi-Fi and Internet"],
      [/bluetooth/i, "Bluetooth"],
      [/battery|charg|drain/i, "Battery and Charging"],
      [/overheat|heat|\bhot\b|lag|slow|stuck on logo|restart/i, "Performance and Heat"],
      [/touch|screen|display/i, "Display"],
      [/update|eligible/i, "Software updates"],
      [/camera/i, "Camera"],
      ["*", "Settings and hidden features"],
    ],
  },
  trendMatch: [
    [/samsung|galaxy|one ui/i, "Samsung Galaxy"],
    [/pixel/i, "Google Pixel"],
    [/xiaomi|redmi|poco|hyperos/i, "Xiaomi / Redmi / POCO"],
    [/vivo|oppo|realme|oneplus/i, "Other Android"],
    [/watch/i, "Android watches"],
    [/buds|earbuds/i, "Android earbuds"],
  ],
  emptyListText: "Not researched yet.",
  appsHeading: (folder, item) => `Model lists inside ${item.n}. Tap one to see its problem list`,
  selfChip: () => "All models",
  sourceText: (deviceName, x) =>
    deviceName === "Trending"
      ? "Trend found in this week's news and community forums. Only the device side is listed; app and account problems go to Tech Analytics 360."
      : x.p
        ? `Real problems people hit on ${deviceName}, plus what they search. Topics with a video already on DeviceCare+ for this brand show under Done.`
        : "Not researched yet. This list gets filled when we reach it.",
  note: "Counts are DeviceCare+ videos for that brand and area, matched by name in the 2,859 uploaded titles, so they are approximate. Done badges are checked by eye. Status changes stay in this browser only.",
  icons: {
    wifi: (
      <>
        <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19.5" r="1" />
      </>
    ),
    bt: (
      <>
        <path d="M7 7l10 10-5 4V3l5 4L7 17" />
      </>
    ),
    bolt: (
      <>
        <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
      </>
    ),
    android: (
      <>
        <path d="M5 16a7 7 0 0 1 14 0z" />
        <path d="M8 9L6.5 6.5M16 9l1.5-2.5" />
        <circle cx="9.5" cy="12.5" r=".6" />
        <circle cx="14.5" cy="12.5" r=".6" />
        <path d="M5 18h14" />
      </>
    ),
    watch: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="3" />
        <path d="M9 6V2h6v4M9 18v4h6v-4M12 9v3l2 1" />
      </>
    ),
    buds: (
      <>
        <path d="M8 4a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3v8h2V4zM16 4a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3v8h-2V4z" />
      </>
    ),
    heat: (
      <>
        <path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3s0-3 0-6z" />
      </>
    ),
    camera: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7l2-3h4l2 3" />
        <circle cx="12" cy="13.5" r="3.5" />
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
