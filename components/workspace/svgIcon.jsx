// Turns a channel config's icon paths (lib/bases/configs) into icon components for Astryx <Icon>.
const cache = new WeakMap();

export function svgIcon(icons, name) {
  if (!name || !icons?.[name]) return null;
  let byName = cache.get(icons);
  if (!byName) cache.set(icons, (byName = {}));
  if (!byName[name]) {
    const paths = icons[name];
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
