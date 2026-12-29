/**
 * Conjunto de ícones em SVG (inline, sem dependências) usado em toda a UI.
 * Todos aceitam `size` e `color` via `currentColor`.
 */
const base = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false
})

export const IconHome = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.8V21h5v-6h4v6h5V9.8" />
  </svg>
)

export const IconBed = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M3 18v-7h18v7" />
    <path d="M3 18h18" />
    <path d="M3 11V7a2 2 0 0 1 2-2h5v6" />
    <path d="M14 8h5a2 2 0 0 1 2 2v1" />
    <circle cx="8" cy="8.5" r="1.4" />
  </svg>
)

export const IconCamera = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M4 8h2.4l1.3-2h6.6l1.3 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
    <circle cx="11" cy="14" r="3.4" />
  </svg>
)

export const IconMountain = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M2 19h20L14.5 6.5 11 13 8.5 10 2 19Z" />
    <path d="m11.6 10.9 2.9 3.1" />
  </svg>
)

export const IconGallery = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="5" width="14" height="12" rx="2" />
    <path d="M7 21h12a2 2 0 0 0 2-2V9" />
    <circle cx="8" cy="9.5" r="1.3" />
    <path d="m4.5 15 3.4-3.4 3 3 2.3-2.2 3 3" />
  </svg>
)

export const IconVideo = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
    <path d="m15.5 11 6-3.2v8.4l-6-3.2Z" />
  </svg>
)

export const IconPlay = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M8 5.2c0-.9 1-1.5 1.8-1l9.2 5.8a1.2 1.2 0 0 1 0 2L9.8 17.8c-.8.5-1.8-.1-1.8-1V5.2Z" />
  </svg>
)

export const IconYouTube = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z" />
  </svg>
)

export const IconGrid = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
  </svg>
)

export const IconList = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M4 6.5h16M4 12h16M4 17.5h10" />
  </svg>
)

export const IconCalendar = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M8 3v4M16 3v4M3 10h18" />
    <path d="M8 14h2M14 14h2M8 17.5h2" />
  </svg>
)

export const IconPin = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
)

export const IconPhone = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M5 3h3l2 5-2.2 1.6a12.5 12.5 0 0 0 6.6 6.6L16 14l5 2v3a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 3 5.2A2 2 0 0 1 5 3Z" />
  </svg>
)

export const IconWhatsApp = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.13-.42-2.15-1.33-.79-.71-1.33-1.58-1.48-1.88-.15-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.2-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.5.07-.77.37-.27.3-1.02 1-1.02 2.43 0 1.43 1.04 2.81 1.19 3 .15.2 2.05 3.14 4.96 4.4.69.3 1.24.48 1.66.61.72.23 1.37.2 1.89.12.56-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.84 9.84 0 0 0 4.7 1.2h.01c5.43 0 9.85-4.42 9.85-9.86A9.79 9.79 0 0 0 19 4.87A9.79 9.79 0 0 0 12.04 2Zm0 17.96h-.01a8.18 8.18 0 0 1-4.16-1.14l-.3-.18-3.09.81.83-3.02-.2-.31a8.16 8.16 0 0 1-1.25-4.36c0-4.52 3.68-8.2 8.19-8.2a8.13 8.13 0 0 1 8.18 8.21c0 4.52-3.68 8.19-8.19 8.19Z" />
  </svg>
)

export const IconInstagram = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const IconFacebook = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.13-2.41-.13-2.38 0-4.02 1.46-4.02 4.12v2.31H7.3V13h2.97v8h3.23Z" />
  </svg>
)

export const IconArrowRight = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

export const IconChevronLeft = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="m14.5 5-7 7 7 7" />
  </svg>
)

export const IconChevronRight = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="m9.5 5 7 7-7 7" />
  </svg>
)

export const IconClose = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const IconCoffee = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
    <path d="M16 9h1.8a2.2 2.2 0 0 1 0 4.4H16" />
    <path d="M3 21h14" />
    <path d="M7.5 3.5c0 .8.8 1.2.8 2M11 3c0 .9.9 1.3.9 2.2" />
  </svg>
)

export const IconWifi = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M2.5 9a14 14 0 0 1 19 0" />
    <path d="M6 12.5a9 9 0 0 1 12 0" />
    <path d="M9.3 16a4.4 4.4 0 0 1 5.4 0" />
    <circle cx="12" cy="19.3" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const IconTv = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="2.5" y="6.5" width="19" height="12" rx="2.5" />
    <path d="m8 3 4 3.5L16 3" />
  </svg>
)

export const IconParking = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M10 17V7h3.2a3.1 3.1 0 0 1 0 6.2H10" />
  </svg>
)

export const IconStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="m12 2.6 2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.44 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95L12 2.6Z" />
  </svg>
)

export const IconLeaf = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M4 20s-.5-6.5 4-11 12-5 12-5-.5 7.5-5 12-11 4-11 4Z" />
    <path d="M4.5 19.5C8 16 12.5 12.5 16.5 9.5" />
  </svg>
)

export const IconCopy = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="9" y="9" width="11" height="11" rx="2.4" />
    <path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5" />
  </svg>
)

export const IconCheck = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
)

export const IconAirConditioning = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="4" width="18" height="7" rx="2" />
    <path d="M6.5 8h11" />
    <path d="M8 14.5c0 1 .9 1.5.9 2.5M12 14.5c0 1 .9 1.5.9 2.5M16 14.5c0 1 .9 1.5.9 2.5" />
  </svg>
)

export const IconSnowflake = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17" />
    <path d="M9.5 4.5 12 6.6l2.5-2.1M9.5 19.5 12 17.4l2.5 2.1" />
  </svg>
)

export const IconQrCode = ({ size = 20 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="7" height="7" rx="1.6" />
    <rect x="14" y="3" width="7" height="7" rx="1.6" />
    <rect x="3" y="14" width="7" height="7" rx="1.6" />
    <path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17.5v3.5" />
  </svg>
)
