export function CountryFlag({ code, size = 16 }: { code: string; size?: number }) {
  const w = Math.round(size * 1.4);
  const h = size;
  const frameStyle = {
    borderRadius: 4,
    flexShrink: 0,
    display: "inline-block",
    verticalAlign: "middle",
    boxShadow: "0 0 0 1px rgba(148, 163, 184, 0.28)",
  } as const;

  if (code === "UZ") {
    return (
      <svg width={w} height={h} viewBox="0 0 28 20" style={frameStyle}>
        <rect width="28" height="6.3" y="0" fill="#0099B5" />
        <rect width="28" height="1" y="6.3" fill="#CE1126" />
        <rect width="28" height="5.4" y="7.3" fill="#FFFFFF" />
        <rect width="28" height="1" y="12.7" fill="#CE1126" />
        <rect width="28" height="6.3" y="13.7" fill="#1EB53A" />
        <circle cx="5.2" cy="3.1" r="1.9" fill="#FFFFFF" />
        <circle cx="6.0" cy="3.1" r="1.5" fill="#0099B5" />
        <circle cx="9.2" cy="2.3" r="0.6" fill="#FFFFFF" />
        <circle cx="11.2" cy="2.3" r="0.6" fill="#FFFFFF" />
        <circle cx="9.2" cy="4.0" r="0.6" fill="#FFFFFF" />
        <circle cx="11.2" cy="4.0" r="0.6" fill="#FFFFFF" />
      </svg>
    );
  }

  if (code === "KZ") {
    return (
      <svg width={w} height={h} viewBox="0 0 28 20" style={frameStyle}>
        <rect width="28" height="20" fill="#00AFCA" />
        <rect width="2.2" height="16" x="2" y="2" fill="#FEC50C" opacity="0.92" />
        <circle cx="15" cy="10" r="3.6" fill="#FEC50C" />
      </svg>
    );
  }

  if (code === "KG") {
    return (
      <svg width={w} height={h} viewBox="0 0 28 20" style={frameStyle}>
        <rect width="28" height="20" fill="#E8112D" />
        <circle cx="14" cy="10" r="4.2" fill="#FFEF00" />
        <circle cx="14" cy="10" r="2.7" fill="#E8112D" />
        <path d="M11.7 9.4 L16.3 10.6 M11.7 10.6 L16.3 9.4" stroke="#FFEF00" strokeWidth="0.9" />
      </svg>
    );
  }

  if (code === "TJ") {
    return (
      <svg width={w} height={h} viewBox="0 0 28 20" style={frameStyle}>
        <rect width="28" height="6" y="0" fill="#CC0000" />
        <rect width="28" height="8" y="6" fill="#FFFFFF" />
        <rect width="28" height="6" y="14" fill="#006600" />
        <path d="M11 11.2 Q14 8.5 17 11.2" stroke="#F8C300" strokeWidth="1.5" fill="none" />
        <circle cx="14" cy="8.2" r="0.8" fill="#F8C300" />
      </svg>
    );
  }

  return (
    <svg width={w} height={h} viewBox="0 0 28 20" style={frameStyle}>
      <rect width="28" height="20" fill="#0F3A5F" />
      <circle cx="14" cy="10" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
      <ellipse cx="14" cy="10" rx="2.6" ry="6" fill="none" stroke="#FFFFFF" strokeWidth="0.8" />
      <line x1="8" y1="10" x2="20" y2="10" stroke="#FFFFFF" strokeWidth="0.8" />
    </svg>
  );
}
