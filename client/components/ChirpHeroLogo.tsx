interface ChirpHeroLogoProps {
  className?: string;
}

export default function ChirpHeroLogo({ className = "" }: ChirpHeroLogoProps) {
  return (
    <svg
      viewBox="0 0 400 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background circle with gradient */}
      <circle
        cx="60"
        cy="60"
        r="45"
        fill="url(#heroGradient)"
        filter="url(#glow)"
      />
      <circle
        cx="60"
        cy="60"
        r="40"
        fill="none"
        stroke="white"
        strokeWidth="1"
        strokeOpacity="0.3"
      />

      {/* Main bird illustration */}
      <path
        d="M35 70c5-10 15-15 25-12 5 1.5 7.5 5 7.5 10 0 2.5-1.5 5-3.8 6.3-2.5 1.3-6.3 1.3-8.8 0-1.3-0.7-2.5-2-2.5-3.8 0-1.3 0.8-2.5 2-3"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="55" cy="52" r="2.5" fill="white" />

      {/* Enhanced sound waves */}
      <path
        d="M75 42c2.5 2.5 2.5 7.5 0 10M80 37c5 5 5 15 0 20M70 50c1.3 1.3 1.3 4 0 5.3"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Secondary sound waves */}
      <path
        d="M85 32c7 7 7 21 0 28"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {/* Main title with premium styling */}
      <text
        x="130"
        y="45"
        fill="#1e40af"
        fontSize="36"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
        letterSpacing="-1px"
      >
        Chirp Club
      </text>

      {/* Professional subtitle */}
      <text
        x="130"
        y="70"
        fill="#64748b"
        fontSize="16"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
        letterSpacing="2px"
      >
        HOSPITALITY MANAGEMENT
      </text>

      {/* Tagline */}
      <text
        x="130"
        y="88"
        fill="#94a3b8"
        fontSize="12"
        fontWeight="400"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.5px"
      >
        Intelligence • Analytics • Excellence
      </text>

      {/* Decorative elements */}
      <circle cx="360" cy="25" r="3" fill="url(#accentGradient)" />
      <circle
        cx="375"
        cy="35"
        r="2"
        fill="url(#accentGradient)"
        opacity="0.7"
      />
      <circle
        cx="385"
        cy="50"
        r="1.5"
        fill="url(#accentGradient)"
        opacity="0.5"
      />

      {/* Elegant accent line */}
      <line
        x1="130"
        y1="95"
        x2="320"
        y2="95"
        stroke="url(#accentGradient)"
        strokeWidth="2"
      />

      {/* Subtle geometric accent */}
      <path
        d="M340 80 L350 85 L345 95 Z"
        fill="url(#accentGradient)"
        opacity="0.3"
      />
    </svg>
  );
}
