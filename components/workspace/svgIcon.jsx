// Turns a channel config's icon paths (lib/bases/configs) into icon components for Astryx <Icon>.
const cache = new WeakMap();

// Icons every channel shares: "trend" marks the Trending list inside a folder (lib/bases/trends.js).
const SHARED = {
  trend: <path d="M12 3c.8 3.2 4.5 5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2 .9-3.4 1.9-4.4.1 1.6.9 2.6 1.9 3C11 8.4 11.2 5.6 12 3z" />,
};

export function svgIcon(icons, name) {
  if (!name || !(icons?.[name] || SHARED[name])) return null;
  let byName = cache.get(icons);
  if (!byName) cache.set(icons, (byName = {}));
  if (!byName[name]) {
    const paths = icons?.[name] || SHARED[name];
    const Component = (props) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {paths}
      </svg>
    );
    Component.displayName = `ChannelIcon(${name})`;
    byName[name] = Component;
  }
  return byName[name];
}
