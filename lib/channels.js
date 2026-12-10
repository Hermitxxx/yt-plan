// Channels shown on the home page and in the top bar.
// Each channel's topics live in data/bases/<slug>.js and its texts and icons in lib/bases/configs/<slug>.jsx.
export const CHANNELS = [
  {
    slug: "tech-analytics-360",
    name: "Tech Analytics 360",
    short: "TA",
    lane: "Apps and accounts on every device: login, codes, payments, subscriptions",
    color: "#0d7a5c",
  },
  {
    slug: "fixsonic",
    name: "FixSonic",
    short: "FS",
    lane: "Gaming: PS5, Portal, Switch, Meta Quest, mobile and PC games",
    color: "#4b3fd1",
  },
  {
    slug: "joy-studio-plus",
    name: "Joy Studio Plus",
    short: "JS",
    lane: "Apple devices: iPhone, Mac, Apple Watch, AirPods",
    color: "#1d1d1f",
  },
  {
    slug: "devicecare-plus",
    name: "DeviceCare+",
    short: "DC",
    lane: "Android phones, watches and earbuds",
    color: "#1a73e8",
  },
  {
    slug: "social-analytic-360",
    name: "Social Analytic 360",
    short: "SA",
    lane: "Windows PC, laptops, TV, routers, printers and smart home",
    color: "#c2410c",
  },
];

export const getChannel = (slug) => CHANNELS.find((c) => c.slug === slug);
