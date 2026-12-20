interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandMark({ variant = 'dark', compact = false }: BrandMarkProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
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
          width="32"
          height="32"
          fill={isLight ? '#FFFFFF' : '#11161D'}
        />
        <path
          d="M7 7H25V11.5H12.5V15H22V19.5H12.5V25H7V7Z"
          fill={isLight ? '#11161D' : '#FFFFFF'}
        />
        <rect x="20.5" y="20.5" width="4.5" height="4.5" fill="#D95D1E" />
      </svg>
      <span
        className={`font-[var(--font-display)] font-bold tracking-[0.04em] uppercase ${
          compact ? 'text-[15px]' : 'text-[16px]'
        } ${isLight ? 'text-white' : 'text-[#11161D]'}`}
      >
        Fortech <span className={isLight ? 'text-[#B4BCC6]' : 'text-[#5B6778]'}>Engineering</span>
      </span>
    </span>
  );
}
