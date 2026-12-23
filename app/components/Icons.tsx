import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function IconSparkle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M12 1.5c.78 5.83 4.67 9.72 10.5 10.5-5.83.78-9.72 4.67-10.5 10.5C11.22 16.67 7.33 12.78 1.5 12 7.33 11.22 11.22 7.33 12 1.5Z" />
    </svg>
  );
}

export function IconHeart(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4l1.4 1.4L12 22l7.4-7.4 1.4-1.4a5.2 5.2 0 0 0 0-7.4Z" />
    </svg>
  );
}

export function IconHeartFilled(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M20.8 4.6a5.3 5.3 0 0 0-7.5 0L12 5.9l-1.3-1.3a5.3 5.3 0 1 0-7.5 7.5L12 21l8.8-8.9a5.3 5.3 0 0 0 0-7.5Z" />
    </svg>
  );
}

export function IconMusic(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 18V5.5l11-2.2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </svg>
  );
}

export function IconMute(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 18V5.5l11-2.2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
      <path d="m3 3 18 18" />
    </svg>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M7.2 4.6a1 1 0 0 1 1.52-.85l11.2 7.4a1 1 0 0 1 0 1.7l-11.2 7.4a1 1 0 0 1-1.52-.85V4.6Z" />
    </svg>
  );
}

export function IconPause(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <rect x="5.5" y="4" width="4.8" height="16" rx="1.4" />
      <rect x="13.7" y="4" width="4.8" height="16" rx="1.4" />
    </svg>
  );
}

export function IconArrowDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m14.5 5-7 7 7 7" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m9.5 5 7 7-7 7" />
    </svg>
  );
}

export function IconHome(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 10.8 12 3.5l8.5 7.3" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M9.7 20v-5.4h4.6V20" />
    </svg>
  );
}

export function IconGallery(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.4" cy="9.2" r="1.6" />
      <path d="m4.5 17 4.7-4.5 3.3 3 2.6-2.4 4.4 4.1" />
    </svg>
  );
}

export function IconFilm(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5" />
    </svg>
  );
}

export function IconCake(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20.5h16" />
      <path d="M5 20.5v-7.2c0-.9.7-1.6 1.6-1.6h10.8c.9 0 1.6.7 1.6 1.6v7.2" />
      <path d="M5 16.2c1.3 1.2 2.7 1.2 4 0 1.3 1.2 2.7 1.2 4 0 1.3 1.2 2.7 1.2 4 0 1 .9 2 .9 3 0" />
      <path d="M8.2 11.6V9.4M12 11.6V9.2M15.8 11.6V9.4" />
      <path d="M8.2 6.2c0 .8-.8 1.2-.8 2.2a.8.8 0 0 0 1.6 0c0-1-.8-1.4-.8-2.2ZM12 5.6c0 .9-.8 1.3-.8 2.4a.8.8 0 0 0 1.6 0c0-1.1-.8-1.5-.8-2.4ZM15.8 6.2c0 .8-.8 1.2-.8 2.2a.8.8 0 0 0 1.6 0c0-1-.8-1.4-.8-2.2Z" />
    </svg>
  );
}

export function IconEnvelope(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.6" />
      <path d="m4 8 8 5.8L20 8" />
    </svg>
  );
}

export function IconShare(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="18" cy="5.5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18.5" r="2.5" />
      <path d="m8.2 10.7 7.6-4M8.2 13.3l7.6 4" />
    </svg>
  );
}

export function IconReplay(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5" />
      <path d="M4 4v4.5h4.5" />
    </svg>
  );
}

export function IconGift(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="9" width="17" height="11.5" rx="2" />
      <path d="M3 9h18v4H3zM12 9v11.5" />
      <path d="M12 9c-2.2 0-4.6-.6-4.6-2.6C7.4 5 8.5 4 9.8 4 11.6 4 12 6.7 12 9Zm0 0c2.2 0 4.6-.6 4.6-2.6C16.6 5 15.5 4 14.2 4 12.4 4 12 6.7 12 9Z" />
    </svg>
  );
}

export function IconExpand(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
    </svg>
  );
}

export function IconSend(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M21 3.5 10.2 14.3" />
      <path d="m21 3.5-6.7 17-4.1-6.2L4 10.2 21 3.5Z" />
    </svg>
  );
}
