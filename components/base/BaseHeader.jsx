// Coloured top bar: channel logo and name, current device tab, sync state and search.
export default function BaseHeader({ config, deviceName, badge, query, onQuery }) {
  return (
    <header>
      <div className="logo">{config.logo}</div>
      <div>
        <h1>{config.name}</h1>
        <div className="sub">{config.subtitle}</div>
      </div>
      <span className="devtag">
        {config.deviceLabel}: {deviceName}
      </span>
      <span className="devtag" style={{ marginLeft: 0, fontSize: 12, opacity: 0.9 }}>
        {badge}
      </span>
      <input
        type="search"
        placeholder={config.searchPlaceholder}
        style={{ marginLeft: 0 }}
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
    </header>
  );
}
