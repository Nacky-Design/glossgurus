const serviceIcons = {
  shield: '<path d="M12 3c2.6 2 5.3 2.8 8 3v5.2c0 4.5-3 7.6-8 9.8-5.2-2.2-8-5.3-8-9.8V6c2.7-.2 5.4-1 8-3Z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
  sparkle: '<path d="M9 2c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6Zm8 9c0 3-1.5 4.5-4.5 4.5 3 0 4.5 1.5 4.5 4.5 0-3 1.5-4.5 4.5-4.5-3 0-4.5-1.5-4.5-4.5ZM5 16v5m-2.5-2.5h5"/>',
  seat: '<path d="M8 4a2 2 0 1 1 4 0v2a2 2 0 1 1-4 0Zm-1 6 2 5h7a3 3 0 0 1 3 3v2H9a2 2 0 0 1-2-2l-2-6a1.6 1.6 0 0 1 2-2Z"/><path d="M5 20h15"/>',
  car: '<path d="M3 16v3m18-3v3M4 11l1.6-4.4A2 2 0 0 1 7.5 5h9a2 2 0 0 1 1.9 1.6L20 11M3 17h18v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Zm3-3h2m8 0h2"/>',
  glass: '<path d="m5 5-3 13h20L19 5H5Z"/><path d="m6 15 5-6m3 5 3-3"/>',
  headlights: '<path d="M13 5h-2a7 7 0 0 0 0 14h2V5Zm4 3 4-2m-4 6h5m-5 4 4 2"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"/><path d="M7 10h.01M10 7h.01M15 7h.01M18 11h.01" stroke-width="2.6"/>',
  trim: '<path d="M8 4h9l3 5v5l-6 6H7l-3-3v-7Z"/><path d="m3 21 18-18"/>',
  drop: '<path d="M12 3c-2.5 3.7-6 7.3-6 11a6 6 0 1 0 12 0c0-3.7-3.5-7.3-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  brush: '<path d="m13 10 6-6a1.4 1.4 0 0 1 2 2l-6 6m-2-2 2 2-3 3-3-3Z"/><path d="M10 12a4 4 0 0 0-4 4c0 1.5-.7 2.7-2 4h5a5 5 0 0 0 4-5"/>',
  vacuum: '<rect x="4" y="12" width="9" height="7" rx="2"/><path d="M13 15h2a2 2 0 0 0 2-2V5h3M6 21h.01m5 0h.01M17 5l-3 4"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="m12 10 1-6m1 8 6 2m-8 0-2 6m0-8-6-2"/>',
  floor: '<path d="m8 3 8 1 4 16H4L8 3Zm1 6h6m-7 4h8m-9 4h10"/>',
  door: '<path d="M4 20V10l6-6h7l3 6v10H4Zm0-9h16m-7 4h3"/>',
  roof: '<path d="M4 17 7 8a3 3 0 0 1 3-2h4a3 3 0 0 1 3 2l3 9H4Zm3-6h10m-8 3h6"/>',
  trunk: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 14h16"/>',
  screen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6m-3-4v4"/>',
  console: '<path d="M7 4h10l3 16H4L7 4Z"/><circle cx="12" cy="10" r="2"/><path d="M9 15h6"/>',
  inspect: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5m-13-10h6m-3-3v6"/>',
};

export function serviceIcon(icon) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + serviceIcons[icon] + '</svg>';
}
