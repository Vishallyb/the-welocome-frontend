// Leaf mark approximating the Welcome Co. logo from the design.
export function LeafMark({ size = 44, color = '#111' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill={color} d="M24 4c-3 5-9 9-13 13-4 4-6 9-4 14 2 4 6 6 9 5 2-1 3-3 3-5 0-3-1-6 0-9 1-2 3-3 5-3s4 1 5 3c1 3 0 6 0 9 0 2 1 4 3 5 3 1 7-1 9-5 2-5 0-10-4-14-4-4-10-8-14-13z" />
      <path fill={color} d="M24 22v20" stroke={color} strokeWidth="0" />
    </svg>
  );
}

export function Logo({ dark = false, tagline = true }) {
  const color = dark ? '#fff' : '#111';
  return (
    <a href="#top" className="logo" aria-label="The Welcome Co. home">
      <LeafMark size={44} color={color} />
      <span className="logo-text">
        <span className="logo-name" style={{ color }}>THE WELCOME CO.</span>
        {tagline && <span className="logo-tag" style={{ color }}>Comfort. Care. Welcome.</span>}
      </span>
    </a>
  );
}
