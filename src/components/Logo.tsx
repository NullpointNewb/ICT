/** 앱 로고 (바다 위 해: 동남권 바닷가 도시). 앱 아이콘 src/app/icon.svg 와 같은 그림이다. */
export function Logo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14a3bd" />
          <stop offset="1" stopColor="#0a5d6e" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill="url(#logo-g)" />
      <circle cx="340" cy="176" r="56" fill="#ef6a48" />
      <path
        d="M92 292c28-30 56-30 84 0s56 30 84 0 56-30 84 0 56 30 84 0"
        fill="none"
        stroke="#fff"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M92 376c28-30 56-30 84 0s56 30 84 0 56-30 84 0 56 30 84 0"
        fill="none"
        stroke="#fff"
        strokeOpacity=".6"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
