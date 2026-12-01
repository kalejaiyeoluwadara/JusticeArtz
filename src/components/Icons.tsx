const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

export const SocialIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'Instagram':
      return (
        <svg {...base}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'TikTok':
      return (
        <svg {...base}>
          <path d="M14 3.5v11.25a3.75 3.75 0 1 1-3.75-3.75" />
          <path d="M14 3.5c.4 2.6 2.3 4.4 5 4.6" />
        </svg>
      )
    case 'YouTube':
      return (
        <svg {...base}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
        </svg>
      )
    case 'Facebook':
      return (
        <svg {...base}>
          <path d="M14 8h3V4.5h-3a4 4 0 0 0-4 4V11H7v3.5h3V21h3.5v-6.5H17l.5-3.5h-4V8.8c0-.5.3-.8.5-.8z" />
        </svg>
      )
    default:
      return null
  }
}

/** Apple-style "›" chevron used after text links. */
export const Chevron = ({ dir = 'right' }: { dir?: 'right' | 'left' }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ transform: dir === 'left' ? 'scaleX(-1)' : undefined, marginLeft: 2 }}>
    <path d="M3 1.5 6.5 5 3 8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const PlayIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.8l11-7.2c.6-.4.6-1.2 0-1.6l-11-7.2C7.9 3.5 7 4 7 4.8z" fill="currentColor" />
  </svg>
)
