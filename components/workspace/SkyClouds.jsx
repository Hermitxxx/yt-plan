// Night-sky backdrop for the sign-in page in the Ember palette: an orange glow, rust halo rings
// and dim brown clouds, all inline SVG.
// Each cloud is a cluster of blurred circles, so it stays soft at any screen size.

const CLOUDS = [
  // [x, y, scale, opacity]
  [140, 760, 1.6, 0.95],
  [520, 820, 2.1, 1],
  [980, 790, 1.9, 0.95],
  [1380, 760, 1.7, 0.9],
  [-60, 560, 1.2, 0.7],
  [1500, 520, 1.1, 0.6],
  [300, 470, 0.8, 0.45],
  [1180, 430, 0.75, 0.4],
];

// one cloud: overlapping puffs on a flat-ish base
const PUFFS = [
  [0, 0, 70],
  [70, -30, 85],
  [150, -10, 75],
  [220, 10, 60],
  [-60, 20, 55],
  [90, 30, 90],
  [180, 35, 70],
];

export default function SkyClouds() {
  return (
    <svg
      data-sky=""
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sky-glow" cx="0.5" cy="0.72" r="0.6">
          <stop offset="0" stopColor="#F2613F" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="#9B3922" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0C0C0C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cloud-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9B3922" />
          <stop offset="1" stopColor="#481E14" />
        </linearGradient>
        <filter id="cloud-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="cloud-softer" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
      </defs>

      <rect width="1600" height="1000" fill="#0C0C0C" />
      <rect width="1600" height="1000" fill="url(#sky-glow)" />

      {/* halo rings behind the card */}
      <circle cx="800" cy="720" r="560" fill="none" stroke="#9B3922" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="800" cy="720" r="430" fill="none" stroke="#F2613F" strokeOpacity="0.18" strokeWidth="1" />

      {/* a wide haze along the bottom */}
      <ellipse cx="800" cy="980" rx="1100" ry="230" fill="#481E14" opacity="0.55" filter="url(#cloud-softer)" />

      {CLOUDS.map(([x, y, s, o], k) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={o * 0.45} filter="url(#cloud-soft)">
          {PUFFS.map(([px, py, r], j) => (
            <circle key={j} cx={px} cy={py} r={r} fill="url(#cloud-fill)" />
          ))}
        </g>
      ))}
    </svg>
  );
}
