// Fish fallback — stylized SVG placeholder badge when the Wikimedia image fails.
// Only simple geometric shapes (ellipse, triangle, circle) — never a hand-drawn fish.

const FishPlaceholder = ({ fish, size = 'normal' }) => {
  const { accent, latin, hy: { name } } = fish;
  const stripes = Array.from({ length: 14 });
  return (
    <div className="fish-placeholder" style={{ '--accent': accent }}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <defs>
          <pattern id={`stripes-${fish.id}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="14" height="14" fill="#0b2033" />
            <rect width="7" height="14" fill="#0e2a44" />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#stripes-${fish.id})`} />
        {/* Single fish silhouette — pure ellipse + triangle */}
        <g transform="translate(200,135)" opacity="0.85">
          <ellipse cx="0" cy="0" rx="78" ry="22" fill={accent} opacity="0.85" />
          <path d="M65,0 L108,-26 L102,0 L108,26 Z" fill={accent} opacity="0.85" />
          <path d="M-55,-12 Q-70,-28 -82,-10 Q-70,6 -55,-4 Z" fill={accent} opacity="0.85" />
          <circle cx="-50" cy="-5" r="2.5" fill="#0b2033" />
        </g>
        <text x="200" y="235" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="11"
          letterSpacing="2" fill="#a8c8e0" opacity="0.7">
          [ {latin.toUpperCase()} ]
        </text>
      </svg>
    </div>
  );
};

// Smart image — tries Wikimedia, falls back to stylized placeholder
const FishImage = ({ fish, className = '' }) => {
  const [failed, setFailed] = React.useState(false);
  if (failed) return <FishPlaceholder fish={fish} />;
  return (
    <img
      className={className}
      src={fish.img}
      alt={fish.hy.name}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
};

Object.assign(window, { FishPlaceholder, FishImage });
