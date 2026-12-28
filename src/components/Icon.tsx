const paths = {
  arrow: 'M5 19 19 5M6 5h13v13',
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M5 5l14 14M6 19h13V6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  pin: 'M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Zm-5.25 0a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 0 1 5.5 0Z',
  mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 6 9-6',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  degree: 'M2 9l10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v7',
  award: 'M19 9A7 7 0 1 1 5 9a7 7 0 0 1 14 0Zm-11 6-1 7 5-3 5 3-1-7',
}

/** Draws a decorative SVG that inherits the surrounding text color. */
export default function Icon({ name, className = 'size-4' }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
