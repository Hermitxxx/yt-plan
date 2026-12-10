// Loads a channel's topic data (data/bases/<slug>.js) on the server only.
const LOADERS = {
  "tech-analytics-360": () => import("@/data/bases/tech-analytics-360"),
  fixsonic: () => import("@/data/bases/fixsonic"),
  "joy-studio-plus": () => import("@/data/bases/joy-studio-plus"),
  "devicecare-plus": () => import("@/data/bases/devicecare-plus"),
  "social-analytic-360": () => import("@/data/bases/social-analytic-360"),
};

export async function loadBaseTopics(slug) {
  const load = LOADERS[slug];
  return load ? (await load()).default : null;
}
