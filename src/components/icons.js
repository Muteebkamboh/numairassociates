// Minimal line icons, drawn on a 24×24 grid with a thin stroke
const paths = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  phone: (
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5A15.5 15.5 0 0 1 2.5 6.2 2.5 2.5 0 0 1 5 3.5Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5l8-2v18M12 21V9l8 2v10M2 21h20" />
      <path d="M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  seal: (
    <>
      <circle cx="12" cy="10" r="6" />
      <path d="m9 15-1.5 6L12 19l4.5 2L15 15" />
      <path d="m9.5 10 1.8 1.8L15 8.2" />
    </>
  ),
  home: (
    <>
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10M10 20v-6h4v6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 6-7" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5M8 13v-2M11 13V9M14 13v-3" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 10v4a1 1 0 0 0 1 1h3l8 5V4L7 9H4a1 1 0 0 0-1 1Z" />
      <path d="M7 15v4a1 1 0 0 0 1 1h1.5M19 9a4 4 0 0 1 0 6" />
    </>
  ),
  // Project facilities ("What's Inside" on project pages)
  plot: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 12h18M12 3v18" />
    </>
  ),
  store: (
    <>
      <path d="M4 10v10h16V10M3 4h18l-1.5 6h-15L3 4Z" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  education: (
    <>
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </>
  ),
  health: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M12 7.5v9M7.5 12h9" />
    </>
  ),
  shopping: (
    <>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  mosque: (
    <>
      <path d="M6 21v-7a6 6 0 0 1 12 0v7M3 21h18M12 5V3" />
      <path d="M10 21v-4a2 2 0 0 1 4 0v4" />
    </>
  ),
  park: (
    <>
      <path d="M12 21v-6M12 15a5 5 0 0 0 5-5c0-3-2.2-7-5-7S7 7 7 10a5 5 0 0 0 5 5ZM5 21h14" />
    </>
  ),
  recreation: (
    <>
      <circle cx="12" cy="9" r="4" />
      <path d="M12 2v1M5.6 4.6l.7.7M18.4 4.6l-.7.7M3 9h1M20 9h1M4 18c2.7-1.3 5.3-1.3 8 0s5.3 1.3 8 0M4 21c2.7-1.3 5.3-1.3 8 0s5.3 1.3 8 0" />
    </>
  ),
  sports: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" />
    </>
  ),
  golf: (
    <>
      <path d="M8 21V3l9 4-9 4" />
      <path d="M4 21c1.5-1.2 5.5-2 8-2s5 .5 7 2" />
    </>
  ),
  road: (
    <>
      <path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v2" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" />
      <path d="M9 7V4h6v3M3 12h18" />
    </>
  ),
  hotel: (
    <>
      <path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6" />
      <circle cx="7" cy="11" r="2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
};

function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;
