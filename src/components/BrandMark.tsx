interface BrandMarkProps {
  light?: boolean;
  className?: string;
}

export function BrandMark({ light = true, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="6"
          fill={light ? '#18334E' : '#10243A'}
          stroke={light ? 'rgba(255,255,255,0.18)' : 'rgba(16,36,58,0.15)'}
        />
        <path
          d="M7 10L11.5 22L16 12.5L20.5 22L25 10"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="24.2" r="2.2" fill="#F28C28" />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-tight whitespace-nowrap shrink-0 ${
          light ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        WeldTool <span className="text-[#F28C28]">2.0</span>
      </span>
    </span>
  );
}
