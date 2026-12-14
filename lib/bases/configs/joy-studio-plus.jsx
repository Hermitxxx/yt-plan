// Joy Studio Plus base: Apple devices (iPhone, Mac, Apple Watch, AirPods).
const config = {
  slug: "joy-studio-plus",
  name: "Joy Studio Plus",
  logo: "JS",
  subtitle: "Apple devices only. Pick a device, then a folder, then a list",
  deviceLabel: "Device",
  searchPlaceholder: "Find a folder or list",
  storageKey: "js-base",
  folderItemsLabel: "lists",
  // Updates stays a channel tab of cards. Trending topics show in a Trending list inside their folder (lib/bases/trends.js).
  trendTabs: ["Updates"],
  // Which device a trend card goes to. Cards not listed (new ones, iDeviceHelp tracker cards)
  // go by trendMatch on their device text. An object splits a card's topics by title.
  trendPlaces: {
    "Apple HomeView": ["HomePod"],
    "OLED MacBook Pro eye strain": ["Mac"],
    "New Apple gifts for Christmas": { "Apple Watch": /apple watch/i, AirPods: /airpods/i, Mac: /\bmac\b/i, iPhone: "*" },
  },
  // Which folder each trending topic goes to: its "Trending" list sits at the top of that folder.
  // [title RegExp, folder]; first match wins, then the card's name is tried, then "*".
  trendFolders: {
    iPhone: [
      [/face id/i, "Face ID and Security"],
      [/battery|charg|getting hot|drain/i, "Battery and Charging"],
      [/camera|aperture|focus|photo/i, "Camera"],
      [/speaker|ringing|vibrat|silent|sound|volume/i, "Sound"],
      [/signal|\bsos\b|5g|wi-?fi|e?sim\b|sim tray|sms|verification code|carplay|pairing|usb|no service|bluetooth|airdrop/i, "Connectivity"],
      [/lag|freez|restart|crash|faster|slow|spinning/i, "Performance"],
      [/screen|display|bright|auto lock|dynamic island|touch|crease|hinge|standby|always on/i, "Display"],
      [/tips|tricks|hidden/i, "Hidden tricks"],
      [/update|downgrade|is out/i, "Updates (iOS)"],
      ["*", "Settings and Features"],
    ],
    iPad: [
      [/battery|charg/i, "Battery and Charging"],
      [/pencil/i, "Apple Pencil"],
      [/keyboard|trackpad/i, "Keyboard and Trackpad"],
      [/display|screen(?! time)|bright|nano-texture/i, "Display"],
      [/wi-?fi|bluetooth|cellular/i, "Connectivity"],
      [/update/i, "Updates (iPadOS)"],
      ["*", "Settings and Features"],
    ],
    "Apple Watch": [
      [/battery|charg/i, "Battery and Charging"],
      [/health|heart|sleep|fitness/i, "Health and Fitness"],
      [/workout/i, "Workouts"],
      [/notification/i, "Notifications"],
      [/restart|lag|slow|freez/i, "Performance"],
      [/update/i, "Updates (watchOS)"],
      [/watch face|display/i, "Display and Watch faces"],
      ["*", "Pairing and setup"],
    ],
    Mac: [
      [/return or exchange|settings to change/i, "Settings and Features"],
      [/battery|charg/i, "Battery and Charging (MacBook)"],
      [/display|screen|flicker|eye|night shift|monitor/i, "Display and external monitors"],
      [/keyboard|trackpad|mouse/i, "Keyboard, Trackpad and Mouse"],
      [/wi-?fi|bluetooth/i, "Wi-Fi and Bluetooth"],
      [/lag|frozen|freez|spinning|slow|heat|hot\b/i, "Performance and heat"],
      [/rosetta|\bapps?\b/i, "Apps and Software"],
      [/update/i, "Updates (macOS)"],
      [/continuity|airdrop|handoff/i, "Continuity"],
      ["*", "Settings and Features"],
    ],
    AirPods: [
      [/battery|charg|case\b/i, "Battery and case"],
      [/noise|quiet|loud|sound|volume(?! swipe)/i, "Sound and noise control"],
      [/swipe|gesture|press|controls?\b/i, "Controls and gestures"],
      [/\bmic|calls?\b/i, "Microphone and calls"],
      [/pair|connect/i, "Connection and pairing"],
      [/firmware|update/i, "Firmware updates"],
      [/hearing|health/i, "Health and hearing"],
      ["*", "Hidden tricks"],
    ],
    HomePod: [
      [/set ?up|mount|what is/i, "Setup"],
      [/reset|update/i, "Updates and reset"],
      [/wi-?fi|connection/i, "Wi-Fi and connection"],
      [/home app|intercom|lock the door|garage/i, "Home hub and Intercom"],
      [/siri|timer|alarm/i, "Siri and voice"],
      [/sound|stereo|music/i, "Sound and stereo pair"],
      ["*", "Setup"],
    ],
  },
  trendMatch: [
    [/iphone|\bios\b|siri/i, "iPhone"],
    [/ipad/i, "iPad"],
    [/watch/i, "Apple Watch"],
    [/\bmac|macos/i, "Mac"],
    [/airpods/i, "AirPods"],
    [/apple tv|tvos/i, "Apple TV"],
    [/homepod|homeview/i, "HomePod"],
    [/vision/i, "Vision Pro"],
  ],
  autoFirstApp: true,
  forceFirstApp: true,
  emptyListText: "Not researched yet.",
  // Model picker per device: [id, label, regex that finds the model in uploaded titles].
  // word is replaced by the model label in topic titles.
  models: {
    "iPhone": {
      word: "iPhone",
      list: [
        ["All","All iPhones",""],
        ["XS","iPhone XS / XS Max","\\bxs\\b"],
        ["11","iPhone 11 Pro / Pro Max","iphone 11\\b"],
        ["12","iPhone 12 Pro / Pro Max","iphone 12\\b"],
        ["13","iPhone 13 Pro / Pro Max","iphone 13\\b"],
        ["14","iPhone 14 Pro / Pro Max","iphone 14\\b"],
        ["15","iPhone 15 Pro / Pro Max","iphone 15\\b"],
        ["16","iPhone 16 Pro / Pro Max","iphone 16\\b"],
        ["17","iPhone 17 Pro / Pro Max","iphone 17\\b"],
        ["18","iPhone 18 Pro / Pro Max","iphone 18\\b|\\b18 pro"],
        ["Air","iPhone Air","iphone air"],
        ["Duo","iPhone Duo","iphone duo"],
      ],
    },
    "AirPods": {
      word: "AirPods",
      list: [
        ["All","All AirPods",""],
        ["A2","AirPods 2","airpods 2\\b"],
        ["A3","AirPods 3","airpods 3\\b"],
        ["A4","AirPods 4","airpods 4\\b(?! .*anc)"],
        ["A4N","AirPods 4 (ANC)","airpods 4.*(anc|noise)"],
        ["A5","AirPods 5","airpods 5\\b"],
        ["P2","AirPods Pro 2","airpods pro 2"],
        ["P3","AirPods Pro 3","airpods pro 3"],
        ["MX","AirPods Max 2","airpods max"],
      ],
    },
    "Mac": {
      word: "Mac",
      list: [
        ["All","All Macs",""],
        ["MBA4","MacBook Air M4","macbook air.*m4"],
        ["MBP4","MacBook Pro M4","macbook pro.*m4"],
        ["MB5","MacBook M5","macbook.*m5"],
        ["MM1","Mac mini M1","mac mini.*\\bm1\\b"],
        ["MM2","Mac mini M2","mac mini.*\\bm2\\b"],
        ["MM4","Mac mini M4","mac mini.*\\bm4\\b"],
      ],
    },
    "Apple Watch": {
      word: "Apple Watch",
      list: [
        ["All","All Apple Watches",""],
        ["S10","Apple Watch Series 10","series 10"],
      ],
    },
  },
  appsHeading: (folder, item) => `Lists inside ${item.n}. Tap one to see its topics`,
  selfChip: (item) => (item.p ? `${item.n} itself` : null),
  sourceText: (deviceName, x) =>
    deviceName === "Updates"
      ? "Software versions from Apple release notes and Apple news sites. Live = out now, Coming = in beta."
      : deviceName === "Trending"
        ? "Trend found in this week's news, Apple Community and support pages. Only the Apple device side is listed; account and app problems go to Tech Analytics 360."
        : x.p
          ? `Real problems people hit on ${deviceName}, plus what they search. Topics with a video already on the channel show under Done. Green tags show search demand (US Google, a month) or why it matters.`
          : "Not researched yet. It gets its own deep list when we reach it.",
  note: "Counts are videos for the chosen device only, matched by name in the 3,036 Joy Studio titles, so they are approximate. Status changes stay in this browser only.",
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
    fold: (
      <>
        <rect x="3" y="4" width="8" height="16" rx="2" />
        <rect x="13" y="4" width="8" height="16" rx="2" />
        <path d="M11 8h2M11 16h2" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
      </>
    ),
    laptop: (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M2 19h20" />
      </>
    ),
    up: (
      <>
        <path d="M12 19V5M6 11l6-6 6 6" />
        <path d="M5 21h14" />
      </>
    ),
    watch: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="3" />
        <path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3M12 10v2l1.5 1" />
      </>
    ),
  },
};

export default config;
