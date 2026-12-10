// Line icon from the channel's icon set; renders nothing for an unknown name.
export default function Icon({ icons, name, className = "ico" }) {
  if (!name || !icons[name]) return null;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}
