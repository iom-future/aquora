export default function AquoraLogo({
  className = "h-8",
  showText = true,
  textClassName = "text-xl",
  subtitleClassName = "text-[9px]",
  showSubtitle = true,
  isDark = false
}) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Rivulyn Hydraulic 'R' Conduit & Rivulet Telemetry Emblem */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full aspect-square flex-shrink-0"
        aria-label="Rivulyn Logo Symbol"
      >
        <defs>
          <linearGradient id="rivulyn-conduit" x1="8" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor={isDark ? "#38BDF8" : "#0284C7"} />
            <stop offset="1" stopColor={isDark ? "#0284C7" : "#0369A1"} />
          </linearGradient>
          <linearGradient id="rivulyn-stream" x1="19" y1="22" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor={isDark ? "#2DD4BF" : "#0D9488"} />
            <stop offset="1" stopColor={isDark ? "#38BDF8" : "#0284C7"} />
          </linearGradient>
        </defs>

        {/* Rounded Technical Conduit Chamber */}
        <rect
          x="3"
          y="3"
          width="38"
          height="38"
          rx="10"
          fill={isDark ? "rgba(2, 132, 199, 0.18)" : "#F0F9FF"}
          stroke={isDark ? "rgba(186, 230, 253, 0.45)" : "#BAE6FD"}
          strokeWidth="1.5"
        />

        {/* Primary 'R' Pressurized Trunk & Loop Conduit */}
        <path
          d="M13.5 33V11H24A6.25 6.25 0 0 1 24 23.5H13.5"
          stroke="url(#rivulyn-conduit)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Diverging Rivulet Outflow Stream */}
        <path
          d="M20.5 23.5C24.8 23.5 25.8 29.5 30.5 33"
          stroke="url(#rivulyn-stream)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* Inner Acoustic / Flow Ripple Telemetry Wave */}
        <path
          d="M17.8 17.25Q19.9 15.65 22 17.25T26.2 17.25"
          stroke={isDark ? "#5EEAD4" : "#0D9488"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Bifurcation Smart Telemetry Node */}
        <circle
          cx="20.5"
          cy="23.5"
          r="2.6"
          fill="#FFFFFF"
          stroke={isDark ? "#2DD4BF" : "#0D9488"}
          strokeWidth="1.8"
        />
      </svg>

      {showText && (
        <div className="flex flex-col justify-center">
          <span className={`font-['Manrope'] font-extrabold tracking-[0.14em] uppercase leading-none ${isDark ? 'text-white' : 'text-[#0F172A]'} ${textClassName}`}>
            Rivulyn
          </span>
          {showSubtitle && (
            <span className={`tracking-[0.22em] uppercase font-semibold mt-1 leading-none ${isDark ? 'text-sky-200' : 'text-[#0284C7]'} ${subtitleClassName}`}>
              Water Intelligence
            </span>
          )}
        </div>
      )}
    </div>
  );
}
