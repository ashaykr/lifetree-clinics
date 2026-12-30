import { useId } from 'react'

export function BrandMark({ className = 'w-10 h-10' }) {
  const uid = useId().replace(/:/g, '')
  const ringGrad = `lt-ring-${uid}`
  const goldGrad = `lt-gold-${uid}`
  const leafGrad = `lt-leaf-${uid}`

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke={`url(#${ringGrad})`} strokeWidth="2.4" />
      <circle cx="32" cy="32" r="24.5" stroke="#0D4F2B" strokeOpacity="0.16" strokeWidth="0.9" />

      <g fill={`url(#${leafGrad})`}>
        <path d="M32 10.5C28.8 14.2 28.8 18.8 32 22.2C35.2 18.8 35.2 14.2 32 10.5Z" />
        <path d="M22.2 14.2C21.2 18.6 23.2 22.6 27.6 24.4C28.4 20.1 26.2 16 22.2 14.2Z" />
        <path d="M41.8 14.2C42.8 18.6 40.8 22.6 36.4 24.4C35.6 20.1 37.8 16 41.8 14.2Z" />
        <path d="M14.8 23.2C16.2 27.6 19.8 30.2 24.5 29.8C23.1 25.4 19.4 22.8 14.8 23.2Z" />
        <path d="M49.2 23.2C47.8 27.6 44.2 30.2 39.5 29.8C40.9 25.4 44.6 22.8 49.2 23.2Z" />
        <path d="M14.5 34.4C17.8 37.6 22 38.2 25.8 36C22.6 32.8 18.3 32.2 14.5 34.4Z" />
        <path d="M49.5 34.4C46.2 37.6 42 38.2 38.2 36C41.4 32.8 45.7 32.2 49.5 34.4Z" />
      </g>

      <path
        d="M32 51.5C32 42 32 31.5 32 21.5"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 36.5C27.5 34.5 24.5 30.8 22.5 26"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 36.5C36.5 34.5 39.5 30.8 41.5 26"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 41.5C27.2 40.5 23.4 38.5 20 35.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M32 41.5C36.8 40.5 40.6 38.5 44 35.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M32 46.8C27.6 47.4 23.8 49.4 20.6 52.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M32 46.8C36.4 47.4 40.2 49.4 43.4 52.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M32 49.5C29.4 51.5 27.6 53.5 26.2 55.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 49.5C34.6 51.5 36.4 53.5 37.8 55.8"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <defs>
        <linearGradient id={ringGrad} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0D4F2B" />
          <stop offset="0.52" stopColor="#146338" />
          <stop offset="1" stopColor="#C99A2E" />
        </linearGradient>
        <linearGradient id={goldGrad} x1="20" y1="22" x2="44" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6C564" />
          <stop offset="0.5" stopColor="#C99A2E" />
          <stop offset="1" stopColor="#A67A1A" />
        </linearGradient>
        <linearGradient id={leafGrad} x1="16" y1="12" x2="48" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#146338" />
          <stop offset="0.55" stopColor="#0D4F2B" />
          <stop offset="1" stopColor="#0A3F22" />
        </linearGradient>
      </defs>
    </svg>
  )
}
