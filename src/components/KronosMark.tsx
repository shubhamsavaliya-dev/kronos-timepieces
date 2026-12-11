interface KronosMarkProps {
  className?: string;
}

export function KronosMark({ className = 'h-7 w-7' }: KronosMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#C9A96E] transition-transform duration-700 group-hover:rotate-45 ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="10.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeDasharray="2 2.5"
      />
      <circle
        cx="14"
        cy="14"
        r="6.25"
        stroke="white"
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <path
        d="M14 1V5.5M14 22.5V27M1 14H5.5M22.5 14H27"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M4.8 4.8L7.2 7.2M20.8 20.8L23.2 23.2M23.2 4.8L20.8 7.2M7.2 20.8L4.8 23.2"
        stroke="white"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="1.75" fill="currentColor" />
    </svg>
  );
}
