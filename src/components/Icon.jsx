import React from 'react';

const paths = {
  cup: <><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 9h1a3 3 0 1 1 0 6h-1M3 22h16M7 5l1-3m4 3 1-3"/></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, bookmark: <path d="M6 4h12v17l-6-4-6 4z"/>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2z"/></>,
  ramp: <><path d="M2 19h20V7zM3 14l16-9M7 12v3m8-7v3"/></>,
  door: <><path d="M3 21h18M6 21V4h12v17M13 13h1"/></>,
  wc: <><path d="M3 12h18c-1 5-4 6-7 6l1 3H9l1-3c-4-1-6-3-7-6ZM4 11V4h4v8"/></>,
  quiet: <><path d="m3 9 4 0 5-5v16l-5-5H3zM16 9l5 6m0-6-5 6"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
  rail: <><path d="M3 18h15a3 3 0 0 0 3-3V5M3 15v6M18 5h5"/></>,
  close: <path d="m5 5 14 14M19 5 5 19"/>, check: <path d="m4 12 5 5L20 6"/>,
  filters: <><path d="M3 6h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="17" r="2"/></>,
  book: <><path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v14"/></>
};
export default function Icon({ name, size = 20, filled = false }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
