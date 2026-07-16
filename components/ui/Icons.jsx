// Centralized inline SVG icon set. Keeping icons as components avoids pulling
// in an external icon library dependency, per project constraints.

function base(props) {
  return {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...props,
  };
}

export function IconLayout(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}

export function IconDevice(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="M11 18h2" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconShare(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6" />
    </svg>
  );
}

export function IconCode(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="m9 8-5 4 5 4" />
      <path d="m15 8 5 4-5 4" />
    </svg>
  );
}

export function IconWordpress(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M4.5 9.5 9 17l2.4-6.5M13 10l3 7 3.5-6.5" />
    </svg>
  );
}

export function IconPen(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="m14 6 4 4" />
    </svg>
  );
}

export function IconBadge(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14 7 21l5-3 5 3-1.5-7" />
    </svg>
  );
}

export function IconWallet(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10h18" />
      <circle cx="16.5" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconHandoff(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M4 12h11" />
      <path d="m11 7 5 5-5 5" />
      <path d="M20 5v14" />
    </svg>
  );
}

export function IconChart(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M4 20V10M11 20V4M18 20v-7" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconChevronDown(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function IconQuote(props) {
  return (
    <svg {...base(props)} viewBox="0 0 32 24" fill="currentColor" stroke="none" aria-hidden="true">
      <path d="M9.5 0C4.3 2.6 1 7.6 1 13.4 1 18.6 4.3 22 8.7 22c3.6 0 6.3-2.8 6.3-6.3 0-3.3-2.4-5.8-5.6-5.8-.6 0-1.1.1-1.6.2C8.4 6.4 11.3 3 15.2 1.3L9.5 0Zm16.8 0c-5.2 2.6-8.5 7.6-8.5 13.4 0 5.2 3.3 8.6 7.7 8.6 3.6 0 6.3-2.8 6.3-6.3 0-3.3-2.4-5.8-5.6-5.8-.6 0-1.1.1-1.6.2C25.2 6.4 28.1 3 32 1.3L26.3 0Z" />
    </svg>
  );
}

export function IconStar({ filled = true, ...props }) {
  return (
    <svg
      {...base(props)}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      aria-hidden="true"
    >
      <path d="m12 3 2.7 5.9 6.3.7-4.7 4.4 1.2 6.3L12 17.2 6.5 20.3l1.2-6.3-4.7-4.4 6.3-.7L12 3Z" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function IconTwitter(props) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none" aria-hidden="true">
      <path d="M20 5.9c-.6.3-1.3.5-2 .6a3.5 3.5 0 0 0 1.5-1.9c-.7.4-1.4.7-2.2.9a3.4 3.4 0 0 0-5.9 3.1A9.8 9.8 0 0 1 4.3 5a3.4 3.4 0 0 0 1.1 4.6c-.5 0-1-.2-1.5-.4v.1a3.4 3.4 0 0 0 2.8 3.4 3.5 3.5 0 0 1-1.5.1 3.4 3.4 0 0 0 3.2 2.4A6.9 6.9 0 0 1 3 16.6a9.7 9.7 0 0 0 5.3 1.6c6.3 0 9.8-5.4 9.8-10.1v-.5c.7-.5 1.3-1.1 1.9-1.7Z" />
    </svg>
  );
}

export function IconLinkedin(props) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="8" cy="8.5" r="1.3" />
      <path d="M6.8 11h2.4v7H6.8z" />
      <path d="M11.6 11h2.3v1c.5-.7 1.2-1.2 2.4-1.2 1.9 0 3 1.2 3 3.7V18h-2.4v-3.1c0-1-.4-1.7-1.3-1.7s-1.5.6-1.5 1.7V18h-2.5v-7Z" />
    </svg>
  );
}

export function IconInstagram(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconGithub(props) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.9-.3 2.9 1a10 10 0 0 1 5.3 0c2-1.3 2.9-1 2.9-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.8-4.6 5 .3.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function IconDribbble(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M4 10.5c4.5 1.2 9.5 1 14.7-1M4.8 17.2c2.5-4.8 6-8.2 9.2-11.7M9.2 4.2c3 4.8 5 9.7 5.8 15.4" />
    </svg>
  );
}

export function IconMapPin(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2C10.7 18.7 5.3 13.3 4.5 5.2A2 2 0 0 1 6.5 3Z" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconArrowUp(props) {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
}

export const SERVICE_ICON_MAP = {
  layout: IconLayout,
  device: IconDevice,
  search: IconSearch,
  mail: IconMail,
  share: IconShare,
  code: IconCode,
  wordpress: IconWordpress,
  pen: IconPen,
  badge: IconBadge,
  wallet: IconWallet,
  handoff: IconHandoff,
  chart: IconChart,
};
